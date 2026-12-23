ALTER TABLE public.order_items ADD COLUMN vendor_id uuid REFERENCES public.vendors(id), ADD COLUMN vendor_name text NOT NULL DEFAULT '', ADD COLUMN vendor_phone text NOT NULL DEFAULT '', ADD COLUMN vendor_city text NOT NULL DEFAULT '', ADD COLUMN vendor_status text NOT NULL DEFAULT 'new', ADD COLUMN vendor_note text NOT NULL DEFAULT '', ADD COLUMN vendor_updated_at timestamptz NOT NULL DEFAULT now();
CREATE INDEX order_items_vendor_created_idx ON public.order_items(vendor_id,vendor_updated_at DESC);
CREATE INDEX order_items_order_idx ON public.order_items(order_id);
UPDATE public.order_items i SET vendor_id=p.vendor_id, vendor_name=coalesce(v.name,''), vendor_phone=coalesce(v.phone,''), vendor_city=coalesce(v.city,'') FROM public.products p LEFT JOIN public.vendors v ON v.id=p.vendor_id WHERE i.product_id=p.id;
CREATE POLICY order_items_vendor_read ON public.order_items FOR SELECT TO authenticated USING (vendor_id IN (SELECT id FROM public.vendors WHERE user_id=(select auth.uid()) AND account_enabled AND is_active));
CREATE OR REPLACE FUNCTION public.reserve_checkout_item() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE p public.products; v public.vendors;
BEGIN
 p:=public.validate_checkout_product(NEW.product_id,NEW.quantity);
 IF p.vendor_id IS NOT NULL THEN
 SELECT * INTO v FROM public.vendors WHERE id=p.vendor_id;
 IF NOT v.is_active OR NOT v.account_enabled THEN RAISE EXCEPTION 'متجر المنتج غير متاح'; END IF;
 END IF;
 NEW.vendor_id:=p.vendor_id; NEW.vendor_name:=coalesce(v.name,''); NEW.vendor_phone:=coalesce(v.phone,''); NEW.vendor_city:=coalesce(v.city,''); NEW.vendor_status:='new'; NEW.vendor_note:=''; NEW.vendor_updated_at:=now();
 NEW.unit_price:=p.price; NEW.product_name:=p.name; NEW.product_image:=coalesce(p.images[1],''); NEW.currency:='YER';
 UPDATE public.products SET stock_left=stock_left-NEW.quantity, sales_count=sales_count+NEW.quantity WHERE id=p.id;
 RETURN NEW;
END $$;
CREATE TRIGGER reserve_checkout_item BEFORE INSERT ON public.order_items FOR EACH ROW EXECUTE FUNCTION public.reserve_checkout_item();
CREATE OR REPLACE FUNCTION public.restore_cancelled_stock() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NEW.status='cancelled' AND OLD.status<>'cancelled' THEN
 UPDATE public.products p SET stock_left=p.stock_left+x.quantity, sales_count=greatest(0,p.sales_count-x.quantity) FROM (SELECT product_id,sum(quantity)::integer quantity FROM public.order_items WHERE order_id=NEW.id GROUP BY product_id) x WHERE p.id=x.product_id;
 UPDATE public.order_items SET vendor_status='cancelled',vendor_updated_at=now() WHERE order_id=NEW.id;
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER restore_cancelled_stock AFTER UPDATE OF status ON public.orders FOR EACH ROW EXECUTE FUNCTION public.restore_cancelled_stock();
CREATE OR REPLACE FUNCTION public.pay_order_from_wallet(_order_id uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE o public.orders; w public.wallets;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'يجب تسجيل الدخول'; END IF;
 SELECT * INTO o FROM public.orders WHERE id=_order_id AND user_id=auth.uid() FOR UPDATE;
 IF o.id IS NULL THEN RAISE EXCEPTION 'الطلب غير موجود'; END IF;
 IF o.payment_status='paid' THEN RETURN; END IF;
 IF o.status='cancelled' OR o.payment_method_code<>'wallet_balance' THEN RAISE EXCEPTION 'الطلب غير قابل للدفع من المحفظة'; END IF;
 PERFORM public.ensure_wallet(auth.uid(),o.currency);
 SELECT * INTO w FROM public.wallets WHERE user_id=auth.uid() AND currency=o.currency FOR UPDATE;
 IF w.balance<o.total THEN RAISE EXCEPTION 'رصيد المحفظة غير كافٍ'; END IF;
 UPDATE public.wallets SET balance=balance-o.total,updated_at=now() WHERE id=w.id;
 INSERT INTO public.wallet_transactions(user_id,wallet_id,currency,amount,kind,transaction_type,description,order_id,balance_before,balance_after,reference_type,reference_id) VALUES(auth.uid(),w.id,o.currency,-o.total,'order_payment','debit','دفع الطلب '||o.order_number,o.id,w.balance,w.balance-o.total,'order',o.id);
 UPDATE public.orders SET payment_status='paid',status='confirmed' WHERE id=o.id;
END $$;
CREATE OR REPLACE FUNCTION public.create_checkout_order(_checkout_token text,_items jsonb,_subtotal numeric,_delivery_fee numeric,_total numeric,_payment_method_code text,_payment_status text,_status public.order_status,_shipping_name text,_shipping_phone text,_shipping_city text,_shipping_district text,_shipping_details text,_shipping_landmark text,_notes text,_latitude numeric DEFAULT NULL,_longitude numeric DEFAULT NULL,_needs_payment_request boolean DEFAULT false,_sender_name text DEFAULT '',_sender_phone text DEFAULT '',_reference text DEFAULT '',_receipt_path text DEFAULT '') RETURNS public.orders LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE o public.orders; m public.payment_methods; fee numeric; existing public.orders;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'يجب تسجيل الدخول'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(auth.uid()::text||coalesce(_checkout_token,''),0));
 SELECT * INTO existing FROM public.orders WHERE user_id=auth.uid() AND checkout_token=_checkout_token;
 IF existing.id IS NOT NULL THEN
 IF existing.payment_method_code='wallet_balance' AND existing.payment_status<>'paid' THEN PERFORM public.pay_order_from_wallet(existing.id); END IF;
 SELECT * INTO existing FROM public.orders WHERE id=existing.id;
 RETURN existing;
 END IF;
 SELECT * INTO m FROM public.payment_methods WHERE code=_payment_method_code AND is_active;
 IF m.id IS NULL THEN RAISE EXCEPTION 'طريقة الدفع غير متاحة'; END IF;
 IF m.requires_receipt AND (nullif(trim(_reference),'') IS NULL OR nullif(trim(_receipt_path),'') IS NULL OR split_part(_receipt_path,'/',1)<>auth.uid()::text) THEN RAISE EXCEPTION 'رقم العملية وإيصال التحويل الخاص بحسابك مطلوبان'; END IF;
 IF m.requires_receipt AND NOT EXISTS(SELECT 1 FROM storage.objects WHERE bucket_id='receipts' AND name=_receipt_path) THEN RAISE EXCEPTION 'لم يتم رفع إيصال التحويل'; END IF;
 SELECT greatest(0,delivery_fee) INTO fee FROM public.site_settings WHERE id=true;
 o:=public.create_secure_order(_checkout_token,_payment_method_code,_shipping_name,_shipping_phone,_shipping_city,_shipping_district,_shipping_details,_notes,_latitude,_longitude,coalesce(fee,0),_items);
 UPDATE public.orders SET shipping_landmark=coalesce(trim(_shipping_landmark),''),payment_status=CASE WHEN m.requires_receipt THEN 'pending' ELSE payment_status END WHERE id=o.id RETURNING * INTO o;
 IF m.requires_receipt THEN
 INSERT INTO public.payment_requests(user_id,order_id,purpose,method_code,amount,currency,sender_name,sender_phone,reference,receipt_path,status) VALUES(auth.uid(),o.id,'order',m.code,o.total,o.currency,coalesce(nullif(trim(_sender_name),''),_shipping_name),coalesce(nullif(trim(_sender_phone),''),_shipping_phone),trim(_reference),_receipt_path,'pending');
 END IF;
 IF m.code='wallet_balance' THEN PERFORM public.pay_order_from_wallet(o.id); END IF;
 PERFORM public.issue_invoice_for_order(o.id);
 DELETE FROM public.cart_items WHERE user_id=auth.uid();
 SELECT * INTO o FROM public.orders WHERE id=o.id;
 RETURN o;
END $$;
REVOKE INSERT ON public.orders,public.order_items FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.create_secure_order(text,text,text,text,text,text,text,text,numeric,numeric,numeric,jsonb) FROM public,anon,authenticated;
CREATE OR REPLACE FUNCTION public.merchant_order_list(p_limit integer DEFAULT 50,p_offset integer DEFAULT 0) RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT coalesce(jsonb_agg(row_data ORDER BY created_at DESC),'[]'::jsonb) FROM (
 SELECT o.created_at,jsonb_build_object('order',jsonb_build_object('id',o.id,'order_number',o.order_number,'status',o.status,'payment_status',o.payment_status,'payment_method_code',o.payment_method_code,'shipping_name',o.shipping_name,'shipping_phone',o.shipping_phone,'shipping_city',o.shipping_city,'shipping_details',concat_ws(' — ',o.shipping_district,o.shipping_details),'created_at',o.created_at,'courier_name',c.name,'courier_phone',c.phone),'items',jsonb_agg(to_jsonb(i) ORDER BY i.id)) row_data
 FROM public.orders o JOIN public.order_items i ON i.order_id=o.id JOIN public.vendors v ON v.id=i.vendor_id LEFT JOIN public.couriers c ON c.id=o.courier_id
 WHERE v.user_id=(select auth.uid()) AND v.account_enabled AND v.is_active GROUP BY o.id,c.id ORDER BY o.created_at DESC,o.id LIMIT least(greatest(p_limit,1),100) OFFSET greatest(p_offset,0)
 ) s;
$$;
REVOKE EXECUTE ON FUNCTION public.merchant_order_list(integer,integer) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.merchant_order_list(integer,integer) TO authenticated;
CREATE OR REPLACE FUNCTION public.update_vendor_order_item_status(p_order_item_id uuid,p_status text,p_note text DEFAULT '') RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE i public.order_items; o public.orders;
BEGIN
 SELECT x.* INTO i FROM public.order_items x JOIN public.vendors v ON v.id=x.vendor_id WHERE x.id=p_order_item_id AND v.user_id=auth.uid() AND v.account_enabled AND v.is_active FOR UPDATE OF x;
 IF i.id IS NULL THEN RAISE EXCEPTION 'الطلب غير متاح لهذا التاجر'; END IF;
 SELECT * INTO o FROM public.orders WHERE id=i.order_id;
 IF o.status='cancelled' OR i.vendor_status IN ('delivered','cancelled') THEN RAISE EXCEPTION 'لا يمكن تعديل الطلب المنتهي'; END IF;
 IF o.payment_method_code<>'cod' AND o.payment_status<>'paid' THEN RAISE EXCEPTION 'انتظر اعتماد الدفع قبل تجهيز الطلب'; END IF;
 IF NOT ((i.vendor_status='new' AND p_status='accepted') OR (i.vendor_status='accepted' AND p_status='processing') OR (i.vendor_status='processing' AND p_status='ready') OR (i.vendor_status='ready' AND p_status='shipped')) THEN RAISE EXCEPTION 'انتقال الحالة غير مسموح'; END IF;
 UPDATE public.order_items SET vendor_status=p_status,vendor_note=left(coalesce(p_note,''),500),vendor_updated_at=now() WHERE id=i.id;
 INSERT INTO public.notifications(user_id,title,body,link_url,kind) VALUES(o.user_id,'تحديث تجهيز الطلب','تحديث منتجات التاجر في الطلب '||o.order_number,'/orders','order');
END $$;
REVOKE EXECUTE ON FUNCTION public.update_vendor_order_item_status(uuid,text,text) FROM public,anon;
GRANT EXECUTE ON FUNCTION public.update_vendor_order_item_status(uuid,text,text) TO authenticated;
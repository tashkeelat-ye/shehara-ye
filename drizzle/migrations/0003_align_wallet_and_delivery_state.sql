CREATE OR REPLACE FUNCTION public.protect_vendor_product() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE _vendor_id uuid;
BEGIN
 IF pg_trigger_depth()>1 THEN RETURN NEW; END IF;
 IF NOT public.is_vendor() THEN RETURN NEW; END IF;
 SELECT v.id INTO _vendor_id FROM public.vendors v WHERE v.user_id=auth.uid() AND v.is_active AND v.account_enabled LIMIT 1;
 IF _vendor_id IS NULL THEN RAISE EXCEPTION 'حساب التاجر غير مفعّل'; END IF;
 IF TG_OP='INSERT' THEN IF NEW.vendor_id IS DISTINCT FROM _vendor_id THEN RAISE EXCEPTION 'لا يمكن إضافة المنتج إلى متجر آخر'; END IF;
 ELSE
 IF OLD.vendor_id IS DISTINCT FROM _vendor_id OR NEW.vendor_id IS DISTINCT FROM OLD.vendor_id THEN RAISE EXCEPTION 'هذا المنتج لا يتبع متجرك'; END IF;
 NEW.rating:=OLD.rating; NEW.reviews_count:=OLD.reviews_count; NEW.sales_count:=OLD.sales_count; NEW.is_featured:=OLD.is_featured; NEW.featured_sort:=OLD.featured_sort;
 END IF;
 IF NEW.total_stock<0 OR NEW.stock_left<0 OR NEW.stock_left>NEW.total_stock THEN RAISE EXCEPTION 'قيم المخزون غير صحيحة'; END IF;
 RETURN NEW;
END $$;
CREATE OR REPLACE FUNCTION public.review_payment_request(_id uuid,_approve boolean,_note text DEFAULT '') RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.payment_requests; w public.wallets; o public.orders;
BEGIN
 IF NOT public.has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'غير مصرح'; END IF;
 SELECT * INTO r FROM public.payment_requests WHERE id=_id FOR UPDATE;
 IF r.id IS NULL OR r.status<>'pending' THEN RAISE EXCEPTION 'العملية غير متاحة'; END IF;
 IF _approve THEN
 IF r.purpose='topup' THEN
 IF r.amount<=0 THEN RAISE EXCEPTION 'المبلغ غير صالح'; END IF;
 PERFORM public.ensure_wallet(r.user_id,coalesce(r.currency,'YER'));
 SELECT * INTO w FROM public.wallets WHERE user_id=r.user_id AND currency=coalesce(r.currency,'YER') FOR UPDATE;
 UPDATE public.wallets SET balance=balance+r.amount,updated_at=now() WHERE id=w.id;
 INSERT INTO public.wallet_transactions(user_id,wallet_id,currency,amount,kind,transaction_type,description,balance_before,balance_after,reference_type,reference_id) VALUES(r.user_id,w.id,w.currency,r.amount,'topup','credit','شحن رصيد عبر '||r.method_code,w.balance,w.balance+r.amount,'payment_request',r.id);
 ELSE
 SELECT * INTO o FROM public.orders WHERE id=r.order_id FOR UPDATE;
 IF o.id IS NULL OR o.status='cancelled' OR o.payment_status='paid' OR o.total<>r.amount THEN RAISE EXCEPTION 'الطلب غير قابل لاعتماد هذا الدفع'; END IF;
 UPDATE public.orders SET payment_status='paid',status='confirmed' WHERE id=r.order_id;
 END IF;
 UPDATE public.payment_requests SET status='approved',admin_note=coalesce(_note,''),reviewed_at=now() WHERE id=_id;
 ELSE
 IF r.purpose='order' AND r.order_id IS NOT NULL THEN UPDATE public.orders SET payment_status='rejected' WHERE id=r.order_id AND payment_status<>'paid'; END IF;
 UPDATE public.payment_requests SET status='rejected',admin_note=coalesce(_note,''),reviewed_at=now() WHERE id=_id;
 END IF;
END $$;
CREATE OR REPLACE FUNCTION public.sync_delivered_vendor_items() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 IF NEW.status='delivered' AND OLD.status<>'delivered' THEN UPDATE public.order_items SET vendor_status='delivered',vendor_updated_at=now() WHERE order_id=NEW.id AND vendor_status<>'cancelled'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER sync_delivered_vendor_items AFTER UPDATE OF status ON public.orders FOR EACH ROW EXECUTE FUNCTION public.sync_delivered_vendor_items();
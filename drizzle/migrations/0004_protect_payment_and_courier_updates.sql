CREATE OR REPLACE FUNCTION public.protect_order_financial_update() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE courier_allowed boolean; wallet_paid boolean;
BEGIN
 IF public.has_role(auth.uid(),'admin') THEN RETURN NEW; END IF;
 courier_allowed:=EXISTS(SELECT 1 FROM public.couriers c WHERE c.id=OLD.courier_id AND c.user_id=auth.uid() AND c.account_enabled AND c.is_active);
 wallet_paid:=NEW.user_id=auth.uid() AND NEW.payment_method_code='wallet_balance' AND EXISTS(SELECT 1 FROM public.wallet_transactions t WHERE t.user_id=NEW.user_id AND t.order_id=NEW.id AND t.kind='order_payment' AND t.amount=-NEW.total AND t.wallet_id IS NOT NULL);
 IF (to_jsonb(NEW)-ARRAY['status','payment_status','updated_at']) IS DISTINCT FROM (to_jsonb(OLD)-ARRAY['status','payment_status','updated_at']) THEN
 RAISE EXCEPTION 'لا يمكن تعديل بيانات الطلب المالية أو تفاصيله'; END IF;
 IF NEW.payment_status IS DISTINCT FROM OLD.payment_status AND NOT (NEW.payment_status='paid' AND ((wallet_paid AND NEW.status='confirmed') OR (courier_allowed AND NEW.payment_method_code='cod' AND OLD.status='shipped' AND NEW.status='delivered'))) THEN RAISE EXCEPTION 'اعتماد الدفع متاح للإدارة فقط'; END IF;
 IF NEW.status IS DISTINCT FROM OLD.status AND NOT ((wallet_paid AND NEW.status='confirmed' AND OLD.status='pending') OR (courier_allowed AND ((OLD.status='confirmed' AND NEW.status='processing') OR (OLD.status='processing' AND NEW.status='shipped') OR (OLD.status='shipped' AND NEW.status='delivered')))) THEN RAISE EXCEPTION 'انتقال حالة الطلب غير مصرح'; END IF;
 IF courier_allowed AND NEW.status IS DISTINCT FROM OLD.status AND NEW.payment_method_code<>'cod' AND NEW.payment_status<>'paid' THEN RAISE EXCEPTION 'انتظر اعتماد الدفع'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER protect_order_financial_update BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.protect_order_financial_update();
CREATE OR REPLACE FUNCTION public.update_courier_order_status_secure(_order_id uuid,_new_status text) RETURNS public.orders LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE c uuid; o public.orders; target public.order_status;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'يجب تسجيل الدخول'; END IF;
 SELECT id INTO c FROM public.couriers WHERE user_id=auth.uid() AND is_active AND account_enabled LIMIT 1;
 IF c IS NULL THEN RAISE EXCEPTION 'حساب التوصيل غير نشط'; END IF;
 target:=_new_status::public.order_status;
 SELECT * INTO o FROM public.orders WHERE id=_order_id AND courier_id=c FOR UPDATE;
 IF o.id IS NULL THEN RAISE EXCEPTION 'الطلب غير مسند إليك'; END IF;
 IF o.status=target THEN RETURN o; END IF;
 IF NOT ((o.status='confirmed' AND target='processing') OR (o.status='processing' AND target='shipped') OR (o.status='shipped' AND target='delivered')) THEN RAISE EXCEPTION 'انتقال الحالة غير مسموح'; END IF;
 IF o.payment_method_code<>'cod' AND o.payment_status<>'paid' THEN RAISE EXCEPTION 'انتظر اعتماد الدفع قبل التوصيل'; END IF;
 UPDATE public.orders SET status=target,payment_status=CASE WHEN target='delivered' AND payment_method_code='cod' THEN 'paid' ELSE payment_status END,updated_at=now() WHERE id=o.id RETURNING * INTO o;
 RETURN o;
END $$;
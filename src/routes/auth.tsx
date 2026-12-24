import { buildHead } from "@/lib/seo";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, Bike, CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, MapPin, Phone, ShieldCheck, ShoppingBag, Sparkles, Store, User } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { isValidYemeniPhone, normalizeYemeniPhone } from "@/lib/phone";
import { supabase } from "@/integrations/supabase/client";
import { YEMEN_GOVERNORATES } from "@/lib/yemen";
import { BrandLogo } from "@/components/brand-logo";
import { VendorLogoCropper } from "@/components/vendor/vendor-logo-cropper";
import { LocationPicker } from "@/components/location-picker";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import authBg from "@/assets/auth-bg.jpg";

type Search = { redirect?: string };
type AccountType = "customer" | "vendor" | "courier";
type Coordinates = { lat: number; lng: number };
export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): Search => (typeof search.redirect === "string" && search.redirect.startsWith("/") && !search.redirect.startsWith("//") ? { redirect: search.redirect } : {}),
  head: () => buildHead({ path: "/auth", title: "تسجيل الدخول وإنشاء الحساب | شهارة", description: "سجل الدخول إلى حساب العميل أو التاجر أو عامل التوصيل في شهارة." }),
  component: AuthPage,
});

function AuthPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const { user, role, signIn, signUp, refreshAuthState, loading } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [accountType, setAccountType] = useState<AccountType>("customer");
  const [step, setStep] = useState(1);
  const [vendorAuthCreated, setVendorAuthCreated] = useState(false);
  const [activeVendorUid, setActiveVendorUid] = useState("");
  const [vendorSetupInProgress, setVendorSetupInProgress] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [province, setProvince] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [storeName, setStoreName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [managerName, setManagerName] = useState("");
  const [managerPhone, setManagerPhone] = useState("");
  const [storePhone, setStorePhone] = useState("");
  const [district, setDistrict] = useState("");
  const [addressDetails, setAddressDetails] = useState("");
  const [storeDescription, setStoreDescription] = useState("");
  const [currency, setCurrency] = useState<"YER" | "SAR">("YER");
  const [payoutMethod, setPayoutMethod] = useState<"kuraimi" | "jeeb" | "onecash">("kuraimi");
  const [payoutAccount, setPayoutAccount] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const checks = useMemo(() => [
    ["8 أحرف على الأقل", password.length >= 8],
    ["حرف كبير A–Z", /[A-Z]/.test(password)],
    ["حرف صغير a–z", /[a-z]/.test(password)],
    ["رقم 0–9", /\d/.test(password)],
    ["رمز خاص !@#$", /[^A-Za-z0-9]/.test(password)],
  ] as [string, boolean][], [password]);
  const strongPassword = checks.every((x) => x[1]);
  const isLogin = mode === "login";
  const vendorSignup = mode === "signup" && accountType === "vendor";

  useEffect(() => {
    if (!user || loading || (busy || vendorSetupInProgress) || (vendorSignup && role !== "vendor")) return;
    try { if (role !== "vendor" && sessionStorage.getItem("shehara:vendor-onboarding")) return; } catch {}
    const home = role === "courier" ? "/courier" : role === "vendor" ? "/merchant/dashboard" : role === "admin" ? "/admin" : "/account";
    const safe = redirect && redirect.startsWith("/") && !redirect.startsWith("//") && !redirect.startsWith("/auth") && (!role || role === "customer") ? redirect : null;
    void navigate({ to: safe ?? home, replace: true });
  }, [user, role, redirect, navigate, loading, vendorSetupInProgress, busy, mode, accountType]);

  const cleanPhone = (value: string) => value.replace(/[^\d]/g, "").replace(/^00967/, "").replace(/^967/, "").replace(/^0/, "").slice(0, 9);
  function reset() {
    setStep(1); setVendorAuthCreated(false); setActiveVendorUid(""); setVendorSetupInProgress(false); setFirstName(""); setSecondName(""); setLastName(""); setPhone(""); setEmail(""); setProvince("");
    setPassword(""); setConfirmPassword(""); setAcceptedTerms(false); setStoreName(""); setOwnerName(""); setManagerName("");
    setManagerPhone(""); setStorePhone(""); setDistrict(""); setAddressDetails(""); setStoreDescription(""); setCurrency("YER");
    setPayoutMethod("kuraimi"); setPayoutAccount(""); setLogoUrl(""); setLocation(null); setShowPassword(false); setShowConfirmPassword(false);
  }
  function switchMode(next: "login" | "signup") { setMode(next); if (next === "signup") setAccountType("customer"); reset(); }

  async function googleAuth() {
    try {
      const callback = new URL("/auth", window.location.origin);
      if (redirect) callback.searchParams.set("redirect", redirect);
      if (accountType === "vendor") { try { sessionStorage.setItem("shehara:vendor-onboarding", "1"); } catch {} }
      const { error } = await lovable.auth.signInWithOAuth("google", { redirect_uri: callback.toString() });
      if (error) toast.error(error.message || "تعذر الاتصال بحساب جوجل.");
    } catch (error) { console.error(error); toast.error("تعذر بدء تسجيل الدخول بحساب جوجل."); }
  }

  useEffect(() => {
    try { if (user && role !== "vendor" && sessionStorage.getItem("shehara:vendor-onboarding")) { setMode("signup"); setAccountType("vendor"); setVendorSetupInProgress(true); setActiveVendorUid(user.id); } } catch {}
  }, [user, role]);

  function validateVendorStep(which: number) {
    if (which === 1) {
      if (!user && !email.trim()) { toast.error("أدخل بريدًا حقيقيًا لتأكيد الحساب وتسجيل الدخول."); return false; }
      if ([firstName, secondName, lastName].some((v) => v.trim().length < 2)) { toast.error("أدخل الاسم الثلاثي كاملاً."); return false; }
      if (!isValidYemeniPhone(phone)) { toast.error("أدخل رقم هاتف يمنيًا صحيحًا من 9 أرقام."); return false; }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { toast.error("تحقق من صيغة البريد الإلكتروني."); return false; }
      if (!user && !strongPassword) { toast.error("أكمل متطلبات قوة كلمة المرور الظاهرة أسفل الحقل."); return false; }
      if (!user && password !== confirmPassword) { toast.error("كلمتا المرور غير متطابقتين."); return false; }
      if (!acceptedTerms) { toast.error("يجب الموافقة على الشروط والأحكام."); return false; }
    }
    if (which === 2) {
      if (!storeName.trim() || !ownerName.trim() || !managerName.trim()) { toast.error("اسم المتجر والمالك والمدير مطلوبة."); return false; }
      if (!province || !district.trim() || !addressDetails.trim()) { toast.error("أدخل المحافظة والمديرية والعنوان التفصيلي."); return false; }
      if (!isValidYemeniPhone(storePhone) || !isValidYemeniPhone(managerPhone)) { toast.error("تحقق من رقم الهاتف الرسمي ورقم هاتف المدير."); return false; }
      if (!payoutAccount.trim()) { toast.error("أدخل رقم حساب/محفظة استلام المستحقات."); return false; }
      if (storeDescription.length > 500) { toast.error("وصف المتجر يجب ألا يتجاوز 500 حرف."); return false; }
    }
    if (which === 3 && !location) { toast.error("حدد موقع المتجر على الخريطة أو استخدم موقعك الحالي."); return false; }
    return true;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (vendorSignup && step < 3) {
      if (!validateVendorStep(step)) return;
      if (step === 1 && !vendorAuthCreated && !user) {
        setBusy(true);
        setVendorSetupInProgress(true);
        try { sessionStorage.setItem("shehara:vendor-onboarding", "1"); } catch {}
        try {
          const accountResult = await signUp({
            phone: cleanPhone(phone),
            fullName: `${firstName.trim()} ${secondName.trim()} ${lastName.trim()}`,
            password,
            ...(email.trim() ? { email: email.trim() } : {}),
          });
          if (accountResult.confirmationRequired) { toast.info("تحقق من بريدك لتأكيد الحساب، ثم سجّل الدخول واختر تسجيل التاجر لإكمال البيانات."); setVendorSetupInProgress(false); return; }
          if (accountResult.error) {
            toast.error(accountResult.error);
            setVendorSetupInProgress(false);
            return;
          }
          const currentUser = (await supabase.auth.getUser()).data.user;
          if (currentUser?.id) setActiveVendorUid(currentUser.id);
          setVendorAuthCreated(true);
          toast.success("تم إنشاء حساب الدخول. يمكنك رفع الشعار أو المتابعة بالشعار الافتراضي.");
          setStep(2);
        } catch (error) {
          console.error("[Auth] vendor auth creation failed:", error);
          toast.error(error instanceof Error ? error.message : "تعذر إنشاء حساب التاجر.");
          setVendorSetupInProgress(false);
        } finally {
          setBusy(false);
        }
      } else {
        setStep((v) => v + 1);
      }
      return;
    }
    if (mode === "signup") {
      if (accountType === "courier") { toast.error("إنشاء حساب عامل التوصيل متاح من لوحة الإدارة فقط."); setAccountType("customer"); return; }
      if (vendorSignup) {
        if (![1, 2, 3].every(validateVendorStep)) return;
      } else {
        if (!email.trim()) { toast.error("أدخل بريدًا حقيقيًا لتأكيد الحساب وتسجيل الدخول."); return; }
        if ([firstName, secondName, lastName].some((v) => v.trim().length < 2)) { toast.error("أدخل الاسم الثلاثي كاملاً."); return; }
        if (!isValidYemeniPhone(phone)) { toast.error("أدخل رقم هاتف يمنيًا صحيحًا."); return; }
        if (!province) { toast.error("اختر المحافظة."); return; }
        if (!strongPassword) { toast.error("كلمة المرور لا تستوفي متطلبات الأمان."); return; }
        if (password !== confirmPassword) { toast.error("كلمتا المرور غير متطابقتين."); return; }
        if (!acceptedTerms) { toast.error("يجب الموافقة على الشروط والأحكام."); return; }
      }
    } else if (!phone.includes("@") && !isValidYemeniPhone(phone)) { toast.error("أدخل رقم هاتف يمنيًا صحيحًا."); return; }

    setBusy(true);
    try {
      const result = isLogin
        ? await signIn({ phone: phone.includes("@") ? phone.trim() : cleanPhone(phone), password })
        : vendorSignup && (vendorAuthCreated || user)
          ? { error: null }
          : await signUp({ phone: cleanPhone(phone), fullName: `${firstName.trim()} ${secondName.trim()} ${lastName.trim()}`, password, ...(email.trim() ? { email: email.trim() } : {}) });
      if ("confirmationRequired" in result && result.confirmationRequired) { toast.info("تحقق من بريدك لتأكيد الحساب، ثم سجّل الدخول."); return; }
      if (result.error) { toast.error(result.error); return; }

      if (mode === "signup" && accountType === "vendor") {
        const currentUser = (await supabase.auth.getUser()).data.user;
        if (!currentUser) { toast.error("لم تُفتح جلسة المستخدم بعد. سجّل الدخول ثم أعد إكمال تسجيل التاجر."); return; }
        setActiveVendorUid(currentUser.id);
        const { error } = await (supabase as any).rpc("register_vendor_account", {
          p_store_name: storeName.trim(), p_city: province, p_phone: cleanPhone(storePhone),
          p_description: storeDescription.trim(), p_first_name: firstName.trim(), p_second_name: secondName.trim(),
          p_last_name: lastName.trim(), p_province: province, p_contact_email: email.trim() || null,
          p_accepted_terms: acceptedTerms, p_owner_name: ownerName.trim(), p_manager_name: managerName.trim(),
          p_manager_phone: cleanPhone(managerPhone), p_store_phone: cleanPhone(storePhone), p_district: district.trim(),
          p_default_currency: currency, p_payout_method: payoutMethod, p_payout_account_number: payoutAccount.trim(),
          p_address_details: addressDetails.trim(), p_latitude: location?.lat ?? null, p_longitude: location?.lng ?? null,
          p_logo_url: logoUrl.trim() || "/logo.png",
        });
        if (error) { console.error("[Auth] vendor registration failed:", error); toast.error(`تعذر حفظ بيانات التاجر: ${error.message}`); return; }
        await refreshAuthState();
        try { sessionStorage.removeItem("shehara:vendor-onboarding"); } catch {}
        setVendorSetupInProgress(false);
        toast.success("تم حفظ حساب التاجر وبيانات المتجر.");
        await navigate({ to: "/merchant/dashboard", replace: true });
        return;
      }
      if (mode === "signup") {
        const currentUser = (await supabase.auth.getUser()).data.user;
        const { error } = await supabase.from("profiles").update({
          first_name: firstName.trim(), second_name: secondName.trim(), last_name: lastName.trim(),
          full_name: `${firstName.trim()} ${secondName.trim()} ${lastName.trim()}`, phone: cleanPhone(phone),
          province, contact_email: email.trim() || null, accepted_terms: true,
        }).eq("id", currentUser?.id ?? "");
        if (error) { console.error("[Auth] profile completion failed:", error); toast.error("تم إنشاء الحساب لكن تعذر حفظ الملف الشخصي."); return; }
        await refreshAuthState(); toast.success("تم إنشاء حساب العميل بنجاح."); return;
      }
      await refreshAuthState(); toast.success("تم تسجيل الدخول بنجاح.");
    } catch (error) {
      console.error("[Auth] submit failed:", error);
      toast.error(error instanceof Error ? error.message : "حدث خطأ غير متوقع.");
    } finally { setBusy(false); }
  }

  return <main dir="rtl" className="relative min-h-[100dvh] overflow-hidden bg-background text-primary-foreground">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0"><img src={authBg} alt="" width={768} height={1344} className="absolute inset-0 h-full w-full object-cover opacity-90" /><div className="absolute inset-0 bg-gradient-to-b from-[#071f29]/70 via-[#071f29]/40 to-[#071f29]/85" /><div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent-solid/20 blur-3xl" /></div>
    <div className="relative mx-auto flex min-h-[100dvh] w-full max-w-7xl items-center justify-center px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-border/10 bg-card/[0.06] shadow-[0_30px_100px_rgba(0,0,0,.35)] backdrop-blur-xl lg:grid-cols-[.92fr_1.08fr]">
        <aside className="relative hidden min-h-[760px] bg-primary p-10 lg:flex lg:flex-col lg:justify-between"><div><div className="inline-flex items-center gap-3 rounded-full border border-border/10 bg-card/5 px-4 py-2"><Sparkles className="h-4 w-4 text-accent-solid" /><span className="text-xs font-semibold text-primary-foreground/80">تجربة شهارة الجديدة</span></div><div className="mt-12 flex justify-center"><div className="flex h-36 w-36 items-center justify-center rounded-[2.25rem] border border-border/15 bg-card/[0.08]"><BrandLogo size={104} priority /></div></div><div className="mt-10 text-center"><p className="text-sm text-primary-foreground/55">شهارة | SHEHARA</p><h2 className="mt-3 text-3xl font-black">تسوّق بلا حدود</h2><p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-primary-foreground/65">منصة يمنية تجمع العملاء والتجار في تجربة تسوق بسيطة وآمنة.</p></div></div><div className="space-y-3"><Feature icon={<ShoppingBag className="h-4 w-4" />} title="كل احتياجاتك في مكان واحد" text="منتجات وعروض وخدمات أقرب إليك." /><Feature icon={<ShieldCheck className="h-4 w-4" />} title="حسابك تحت الحماية" text="تسجيل آمن وربط مباشر بقاعدة البيانات." /><p className="pt-3 text-center text-[10px] text-primary-foreground/35">© شهارة للتسوق — تسوّق بلا حدود</p></div></aside>
        <section className="min-w-0 bg-card text-card-foreground"><div className="mx-auto w-full max-w-xl p-5 sm:p-8 lg:p-10">
          <div className="mb-7 flex items-center justify-between gap-4"><div className="flex w-full flex-col items-center lg:hidden"><img src="/logo.png" alt="شهارة SHEHARA" width={120} height={120} className="h-28 w-28 rounded-3xl bg-card object-contain p-2 shadow-md" /></div><div className="mr-auto hidden rounded-full bg-card px-3 py-1.5 text-[10px] font-semibold text-foreground sm:flex">منصة تسوق يمنية</div></div>
          <div className="mb-7"><div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/[.07] px-3 py-1.5 text-[10px] font-bold text-foreground"><LockKeyhole className="h-3.5 w-3.5" />دخول آمن إلى حسابك</div><h1 className="text-2xl font-black text-foreground sm:text-3xl">{isLogin ? "مرحبًا بعودتك" : vendorSignup ? "تسجيل متجر جديد" : "أنشئ حسابك في شهارة"}</h1><p className="mt-2 text-xs leading-6 text-muted-foreground">{isLogin ? "سجّل الدخول واستكمل رحلتك في شهارة." : vendorSignup ? "أكمل الخطوات الثلاث لتسجيل المتجر وحفظ بياناته." : "أنشئ حسابك كعميل وابدأ رحلتك معنا."}</p></div>
          <div className="mb-6 grid grid-cols-2 rounded-2xl border border-border/[.06] bg-card p-1.5 shadow-sm"><ModeButton active={isLogin} onClick={() => switchMode("login")}>تسجيل الدخول</ModeButton><ModeButton active={!isLogin} onClick={() => switchMode("signup")}>إنشاء حساب</ModeButton></div>
          {isLogin ? <div className="mb-6"><p className="mb-2.5 text-[11px] font-bold text-foreground">الدخول إلى</p><div className="grid grid-cols-3 gap-2"><TypeButton active={accountType === "customer"} icon={<User className="h-5 w-5" />} title="عميل" desc="التسوق والطلبات" onClick={() => setAccountType("customer")} /><TypeButton active={accountType === "vendor"} icon={<Store className="h-5 w-5" />} title="تاجر" desc="إدارة متجرك" onClick={() => setAccountType("vendor")} /><TypeButton active={accountType === "courier"} icon={<Bike className="h-5 w-5" />} title="توصيل" desc="تسليم الطلبات" onClick={() => setAccountType("courier")} /></div></div> : <div className="mb-6"><p className="mb-2.5 text-[11px] font-bold text-foreground">نوع الحساب</p><div className="grid grid-cols-2 gap-3"><TypeButton active={accountType === "customer"} icon={<User className="h-5 w-5" />} title="حساب عميل" desc="للتسوق والطلبات" onClick={() => { setAccountType("customer"); setStep(1); }} /><TypeButton active={accountType === "vendor"} icon={<Store className="h-5 w-5" />} title="حساب تاجر" desc="إدارة متجرك" onClick={() => { setAccountType("vendor"); setStep(1); }} /></div></div>}
          {vendorSignup ? <div className="mb-5 grid grid-cols-3 gap-2">{["الحساب", "المتجر والمالية", "الشعار والموقع"].map((name, i) => <div key={name} className={`rounded-xl px-2 py-2 text-center text-[10px] font-black ${step === i + 1 ? "bg-primary text-primary-foreground" : step > i + 1 ? "bg-accent-solid/10 text-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}. {name}</div>)}</div> : null}
          <form noValidate onSubmit={submit} className="space-y-4">
            <div className={vendorSignup && step > 1 ? "hidden" : "space-y-4"}>
            {mode === "signup" ? <><div className="grid gap-3 sm:grid-cols-2"><Field label="الاسم الأول *" id="firstName"><input id="firstName" required value={firstName} onChange={(e) => setFirstName(e.target.value)} maxLength={50} className={inputCls} autoComplete="given-name" /></Field><Field label="الاسم الثاني *" id="secondName"><input id="secondName" required value={secondName} onChange={(e) => setSecondName(e.target.value)} maxLength={50} className={inputCls} /></Field></div><Field label="اللقب *" id="lastName"><input id="lastName" required value={lastName} onChange={(e) => setLastName(e.target.value)} maxLength={60} className={inputCls} autoComplete="family-name" /></Field></> : null}
            <Field label={isLogin ? "البريد الإلكتروني أو رقم الهاتف *" : "رقم الهاتف اليمني *"} id="phone"><div className="relative"><Phone className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/65" /><input id="phone" required value={phone} onChange={(e) => setPhone(isLogin ? e.target.value : cleanPhone(e.target.value))} inputMode={isLogin ? "text" : "numeric"} autoComplete={isLogin ? "username" : "tel"} dir="ltr" maxLength={isLogin ? 254 : 9} placeholder={isLogin ? "البريد الإلكتروني أو رقم الهاتف" : "7XXXXXXXX"} className={`${inputCls} pr-10`} /></div><p className="mt-1 text-[10px] text-muted-foreground">{isLogin ? "استخدم البريد الذي أنشأت به الحساب أو رقم هاتف حسابك السابق." : "9 أرقام ويبدأ بـ 70 أو 71 أو 73 أو 77."}</p></Field>
            {mode === "signup" ? <><Field label="البريد الإلكتروني *" id="email"><div className="relative"><Mail className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/65" /><input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" className={`${inputCls} pr-10`} /></div></Field><Field label="المحافظة *" id="province"><select id="province" required value={province} onChange={(e) => setProvince(e.target.value)} className={inputCls}><option value="">اختر المحافظة</option>{YEMEN_GOVERNORATES.map((p) => <option key={p}>{p}</option>)}</select></Field></> : null}
            <Field label="كلمة المرور *" id="password"><PasswordInput id="password" value={password} show={showPassword} onChange={setPassword} onToggle={() => setShowPassword((v) => !v)} isLogin={isLogin} /></Field>
            {mode === "signup" ? <><div className="grid grid-cols-2 gap-2 rounded-xl bg-card p-3 ring-1 ring-border">{checks.map(([label, valid]) => <p key={label} className={`flex items-center gap-1.5 text-[10px] ${valid ? "text-emerald-700" : "text-muted-foreground"}`}><CheckCircle2 className="h-3.5 w-3.5" />{label}</p>)}</div><Field label="تأكيد كلمة المرور *" id="confirmPassword"><PasswordInput id="confirmPassword" value={confirmPassword} show={showConfirmPassword} onChange={setConfirmPassword} onToggle={() => setShowConfirmPassword((v) => !v)} isLogin={false} /></Field></> : null}
            </div>
            {vendorSignup && step === 2 ? <div className="space-y-4 rounded-2xl border border-primary/10 bg-primary/[.035] p-4"><h2 className="flex items-center gap-2 font-black text-foreground"><Store className="h-5 w-5" />بيانات المتجر والمالية</h2>
              <Field label="اسم المتجر *" id="storeName"><input id="storeName" required value={storeName} onChange={(e) => setStoreName(e.target.value)} maxLength={120} className={inputCls} /></Field>
              <Field label="اسم مالك المتجر *" id="ownerName"><input id="ownerName" required value={ownerName} onChange={(e) => setOwnerName(e.target.value)} maxLength={120} className={inputCls} /></Field>
              <Field label="اسم المدير المسؤول *" id="managerName"><input id="managerName" required value={managerName} onChange={(e) => setManagerName(e.target.value)} maxLength={120} className={inputCls} /></Field>
              <div className="grid gap-3 sm:grid-cols-2"><Field label="هاتف المدير *" id="managerPhone"><input id="managerPhone" required value={managerPhone} onChange={(e) => setManagerPhone(cleanPhone(e.target.value))} inputMode="numeric" dir="ltr" maxLength={9} className={inputCls} /></Field><Field label="هاتف المتجر الرسمي *" id="storePhone"><input id="storePhone" required value={storePhone} onChange={(e) => setStorePhone(cleanPhone(e.target.value))} inputMode="numeric" dir="ltr" maxLength={9} className={inputCls} /></Field></div>
              <div className="grid gap-3 sm:grid-cols-2"><Field label="المحافظة *" id="vendorProvince"><select id="vendorProvince" required value={province} onChange={(e) => setProvince(e.target.value)} className={inputCls}><option value="">اختر المحافظة</option>{YEMEN_GOVERNORATES.map((p) => <option key={p}>{p}</option>)}</select></Field><Field label="المديرية *" id="district"><input id="district" required value={district} onChange={(e) => setDistrict(e.target.value)} maxLength={100} className={inputCls} /></Field></div>
              <Field label="العنوان التفصيلي *" id="addressDetails"><textarea id="addressDetails" required value={addressDetails} onChange={(e) => setAddressDetails(e.target.value)} maxLength={500} className={`${inputCls} h-24 py-3`} placeholder="الحي والشارع وأقرب معلم" /></Field>
              <Field label="وصف المتجر" id="storeDescription"><textarea id="storeDescription" value={storeDescription} onChange={(e) => setStoreDescription(e.target.value)} maxLength={500} className={`${inputCls} h-20 py-3`} /></Field>
              <div className="grid gap-3 sm:grid-cols-2"><Field label="العملة الافتراضية" id="currency"><select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value as "YER" | "SAR")} className={inputCls}><option value="YER">ريال يمني (YER)</option><option value="SAR">ريال سعودي (SAR)</option></select></Field><Field label="وسيلة استلام المستحقات" id="payoutMethod"><select id="payoutMethod" value={payoutMethod} onChange={(e) => setPayoutMethod(e.target.value as "kuraimi" | "jeeb" | "onecash")} className={inputCls}><option value="kuraimi">الكريمي</option><option value="jeeb">جيب</option><option value="onecash">ون كاش</option></select></Field></div>
              <Field label="رقم الحساب / المحفظة *" id="payoutAccount"><input id="payoutAccount" required value={payoutAccount} onChange={(e) => setPayoutAccount(e.target.value)} dir="ltr" maxLength={120} className={inputCls} /></Field>
            </div> : null}
            {vendorSignup && step === 3 ? <div className="space-y-5 rounded-2xl border border-primary/10 bg-primary/[.035] p-4"><h2 className="flex items-center gap-2 font-black text-foreground"><MapPin className="h-5 w-5" />الشعار والموقع</h2><VendorLogoCropper userId={user?.id || activeVendorUid} onUploaded={setLogoUrl} value={logoUrl} disabled={busy} />
            <p className="text-xs leading-6 text-muted-foreground">رفع الشعار اختياري؛ إذا لم ترفع شعارًا فسيُستخدم شعار شهارة الافتراضي.</p><div><p className="mb-2 text-sm font-bold">حدد موقع المتجر *</p><LocationPicker value={location} onChange={setLocation} onConfirmed={(d) => { setLocation({ lat: d.lat, lng: d.lng }); if (d.address && !addressDetails.trim()) setAddressDetails(d.address); toast.success("تم اعتماد موقع المتجر."); }} height={300} /></div>{location ? <p dir="ltr" className="rounded-lg bg-card p-3 text-xs text-muted-foreground">{location.lat.toFixed(6)}, {location.lng.toFixed(6)}</p> : null}<p className="text-xs leading-6 text-muted-foreground">اسحب الدبوس أو اضغط على الخريطة. تُحفظ الإحداثيات ضمن بيانات المتجر.</p></div> : null}
            {mode === "signup" ? <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border/[.06] bg-card p-3.5 shadow-sm"><input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#0E4D64]" /><span className="text-xs leading-5">أوافق على <Link to="/page/$slug" params={{ slug: "terms" }} className="font-bold text-foreground underline">الشروط والأحكام</Link> وسياسة استخدام شهارة.</span></label> : null}
            <div className="flex gap-2">{vendorSignup && step > 1 ? <Button variant="ghost" type="button" onClick={() => setStep((v) => v - 1)} disabled={busy} className="h-12 flex-1 rounded-2xl border border-primary/20 bg-card text-sm font-black text-foreground">السابق</Button> : null}<Button variant="ghost" type="submit" disabled={busy || loading} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-black text-primary-foreground shadow-sm hover:bg-primary disabled:opacity-60">{busy ? "جارٍ الحفظ..." : isLogin ? accountType === "courier" ? "دخول عامل التوصيل" : "تسجيل الدخول" : vendorSignup && step < 3 ? "التالي" : accountType === "vendor" ? "إنشاء حساب التاجر" : "إنشاء حساب العميل"}<ArrowLeft className="h-4 w-4" /></Button></div>
          </form>
          {accountType !== "courier" && (!vendorSignup || (step === 1 && !user)) ? <><div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-foreground/[.07]" /><span className="text-[10px] text-muted-foreground">أو</span><span className="h-px flex-1 bg-foreground/[.07]" /></div><Button variant="ghost" type="button" onClick={googleAuth} disabled={busy || loading} className="flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F] dark:border-[#8E918F] dark:bg-[#131314] dark:text-[#E3E3E3]"><GoogleMark />المتابعة باستخدام Google</Button></> : null}
          <Button variant="ghost" type="button" onClick={() => switchMode(isLogin ? "signup" : "login")} className="mt-5 flex w-full items-center justify-center gap-2 text-xs font-bold text-foreground">{isLogin ? "ليس لديك حساب؟ إنشاء حساب جديد" : "لديك حساب بالفعل؟ تسجيل الدخول"}<ArrowLeft className="h-3.5 w-3.5" /></Button>
          {isLogin && accountType === "courier" ? <p className="mt-5 rounded-2xl bg-primary/[.04] p-3 text-xs leading-6 text-muted-foreground"><ShieldCheck className="inline h-4 w-4" /> حسابات عمال التوصيل يتم إنشاؤها من لوحة الإدارة فقط.</p> : null}
          <div className="mt-7 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><LockKeyhole className="h-3 w-3" />بياناتك محمية ويتم التعامل معها بأمان.</div>
        </div></section>
      </div>
    </div>
  </main>;
}
function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) { return <div className="flex items-start gap-3 rounded-2xl border border-border/10 bg-card/[.05] p-3.5"><div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-xl bg-accent-solid/10 text-accent-solid">{icon}</div><div><p className="text-xs font-bold text-primary-foreground/90">{title}</p><p className="mt-1 text-[10px] leading-5 text-primary-foreground/45">{text}</p></div></div>; }
function ModeButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) { return <Button variant="ghost" type="button" onClick={onClick} className={`h-10 rounded-xl text-xs font-black ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-foreground/[.03]"}`}>{children}</Button>; }
function TypeButton({ active, icon, title, desc, onClick }: { active: boolean; icon: ReactNode; title: string; desc: string; onClick: () => void }) { return <Button variant="ghost" type="button" onClick={onClick} className={`h-auto w-full flex-col items-start justify-start gap-0 whitespace-normal rounded-2xl border p-3.5 text-right ${active ? "border-primary/25 bg-primary/[.07]" : "border-border/[.06] bg-card"}`}><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/[.07] text-foreground">{icon}</div><p className="text-sm font-black text-foreground">{title}</p><p className="mt-1 text-xs text-muted-foreground">{desc}</p></Button>; }
function Field({ label, id, children }: { label: string; id: string; children: ReactNode }) { return <div><label htmlFor={id} className="text-sm font-bold text-foreground">{label}</label><div className="mt-1.5">{children}</div></div>; }
function PasswordInput({ id, value, show, onChange, onToggle, isLogin }: { id: string; value: string; show: boolean; onChange: (value: string) => void; onToggle: () => void; isLogin: boolean }) { return <div className="relative"><input id={id} type={show ? "text" : "password"} required value={value} onChange={(e) => onChange(e.target.value)} maxLength={72} autoComplete={isLogin ? "current-password" : "new-password"} className={`${inputCls} pl-12`} /><Button variant="ghost" type="button" onClick={onToggle} aria-label={show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-xl p-2 text-muted-foreground">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button></div>; }
const inputCls = "h-11 w-full rounded-2xl border border-border/[.07] bg-card px-3 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary/35 focus:ring-4 focus:ring-primary/[.07]";

function GoogleMark() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>; }

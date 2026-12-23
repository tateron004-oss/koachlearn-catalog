// Koach Learn's own sign-in and buy screens (owner, 22 December 2026: Koach Learn is in charge of learning, tutoring and payments, and "we cannot confuse our users":
// many read very little and rarely use a computer). One question on each screen, one big button, a button that reads the screen aloud, a way back to the lesson, and
// one window from start to finish: the payment company's page opens in this same window and comes back here. The accounts are the same ones the tutor uses; this
// page asks the server quietly in the background and nobody is sent to the tutor's own screens.
(() => {
  const API = "https://learn.koachlearn.com";
  const RTL = ["ar"];
  const NAMES = { en: "English", es: "Español", fr: "Français", ar: "العربية", sw: "Kiswahili", ha: "Hausa", am: "አማርኛ", yo: "Yorùbá", ig: "Igbo", pt: "Português" };
  const TEXT = {
    en: { stop: "Stop reading", back: "Back to my lesson", all: "All courses", listen: "Read it to me", wait: "Please wait…", start: "Sign in to learn with your tutor", isNew: "I am new", have: "I have an account", name: "Your name", email: "Your email", password: "Your password", rule: "Use 8 or more letters or numbers.", show: "Show password", where: "Where do you live?", pick: "Choose your country", other: "Another country", create: "Create my account", signin: "Sign in", forgot: "I forgot my password", sendLink: "Send me a link", sent: "Check your email. Press the link in it.", newPassword: "Choose a new password", save: "Save", saved: "Saved. Now sign in.", hello: "Hello, {name}", choose: "What do you want to buy?", course1: "1 course", course3: "3 courses", course10: "10 courses", year: "Every course for one year", safe: "You will pay on a safe payment page. Then you come back here.", ready: "You can learn now.", learn: "Start learning", find: "Choose a course", paid: "Thank you. You have paid.", unpaid: "The payment is not finished. You can try again.", again: "Try again", out: "Not you? Sign out", eName: "Write your name.", eEmail: "Write your email.", ePlace: "Choose your country.", eExists: "That email already has an account. Sign in.", eWrong: "The email or password is not right.", eLink: "That link is too old. Ask for a new one.", eBusy: "It did not work. Check your internet and try again." },
    es: { stop: "Dejar de leer", back: "Volver a mi lección", all: "Todos los cursos", listen: "Léemelo", wait: "Espera un momento…", start: "Entra para aprender con tu tutor", isNew: "Soy nuevo", have: "Ya tengo cuenta", name: "Tu nombre", email: "Tu correo", password: "Tu contraseña", rule: "Usa 8 o más letras o números.", show: "Ver contraseña", where: "¿Dónde vives?", pick: "Elige tu país", other: "Otro país", create: "Crear mi cuenta", signin: "Entrar", forgot: "Olvidé mi contraseña", sendLink: "Enviarme un enlace", sent: "Mira tu correo. Toca el enlace.", newPassword: "Elige una contraseña nueva", save: "Guardar", saved: "Guardada. Ahora entra.", hello: "Hola, {name}", choose: "¿Qué quieres comprar?", course1: "1 curso", course3: "3 cursos", course10: "10 cursos", year: "Todos los cursos durante un año", safe: "Pagarás en una página de pago segura. Después vuelves aquí.", ready: "Ya puedes aprender.", learn: "Empezar a aprender", find: "Elegir un curso", paid: "Gracias. Ya pagaste.", unpaid: "El pago no se terminó. Puedes intentarlo otra vez.", again: "Intentar otra vez", out: "¿No eres tú? Salir", eName: "Escribe tu nombre.", eEmail: "Escribe tu correo.", ePlace: "Elige tu país.", eExists: "Ese correo ya tiene una cuenta. Entra.", eWrong: "El correo o la contraseña no son correctos.", eLink: "Ese enlace ya no sirve. Pide uno nuevo.", eBusy: "No funcionó. Revisa tu internet e inténtalo otra vez." },
    fr: { stop: "Arrêter la lecture", back: "Revenir à ma leçon", all: "Tous les cours", listen: "Lisez-le-moi", wait: "Un instant…", start: "Connectez-vous pour apprendre avec votre tuteur", isNew: "Je suis nouveau", have: "J’ai un compte", name: "Votre nom", email: "Votre e-mail", password: "Votre mot de passe", rule: "8 lettres ou chiffres au moins.", show: "Voir le mot de passe", where: "Où habitez-vous ?", pick: "Choisissez votre pays", other: "Un autre pays", create: "Créer mon compte", signin: "Se connecter", forgot: "J’ai oublié mon mot de passe", sendLink: "Envoyez-moi un lien", sent: "Regardez vos e-mails. Appuyez sur le lien.", newPassword: "Choisissez un nouveau mot de passe", save: "Enregistrer", saved: "C’est enregistré. Connectez-vous.", hello: "Bonjour, {name}", choose: "Que voulez-vous acheter ?", course1: "1 cours", course3: "3 cours", course10: "10 cours", year: "Tous les cours pendant un an", safe: "Vous paierez sur une page de paiement sécurisée. Puis vous reviendrez ici.", ready: "Vous pouvez apprendre maintenant.", learn: "Commencer à apprendre", find: "Choisir un cours", paid: "Merci. Vous avez payé.", unpaid: "Le paiement n’est pas terminé. Vous pouvez réessayer.", again: "Réessayer", out: "Ce n’est pas vous ? Se déconnecter", eName: "Écrivez votre nom.", eEmail: "Écrivez votre e-mail.", ePlace: "Choisissez votre pays.", eExists: "Cet e-mail a déjà un compte. Connectez-vous.", eWrong: "L’e-mail ou le mot de passe n’est pas bon.", eLink: "Ce lien est trop ancien. Demandez-en un nouveau.", eBusy: "Cela n’a pas marché. Vérifiez votre internet et réessayez." },
    pt: { stop: "Parar a leitura", back: "Voltar para minha aula", all: "Todos os cursos", listen: "Leia para mim", wait: "Aguarde…", start: "Entre para aprender com seu tutor", isNew: "Sou novo", have: "Já tenho conta", name: "Seu nome", email: "Seu e-mail", password: "Sua senha", rule: "Use 8 ou mais letras ou números.", show: "Mostrar senha", where: "Onde você mora?", pick: "Escolha seu país", other: "Outro país", create: "Criar minha conta", signin: "Entrar", forgot: "Esqueci minha senha", sendLink: "Envie um link para mim", sent: "Veja seu e-mail. Toque no link.", newPassword: "Escolha uma senha nova", save: "Salvar", saved: "Salva. Agora entre.", hello: "Olá, {name}", choose: "O que você quer comprar?", course1: "1 curso", course3: "3 cursos", course10: "10 cursos", year: "Todos os cursos por um ano", safe: "Você vai pagar em uma página de pagamento segura. Depois volta para cá.", ready: "Você já pode aprender.", learn: "Começar a aprender", find: "Escolher um curso", paid: "Obrigado. Você pagou.", unpaid: "O pagamento não terminou. Você pode tentar de novo.", again: "Tentar de novo", out: "Não é você? Sair", eName: "Escreva seu nome.", eEmail: "Escreva seu e-mail.", ePlace: "Escolha seu país.", eExists: "Esse e-mail já tem uma conta. Entre.", eWrong: "O e-mail ou a senha não estão certos.", eLink: "Esse link é antigo. Peça um novo.", eBusy: "Não funcionou. Veja sua internet e tente de novo." },
    sw: { stop: "Acha kusoma", back: "Rudi kwenye somo langu", all: "Kozi zote", listen: "Nisomee", wait: "Subiri kidogo…", start: "Ingia ili ujifunze na mwalimu wako", isNew: "Mimi ni mgeni", have: "Nina akaunti", name: "Jina lako", email: "Barua pepe yako", password: "Nenosiri lako", rule: "Tumia herufi au namba 8 au zaidi.", show: "Onyesha nenosiri", where: "Unaishi wapi?", pick: "Chagua nchi yako", other: "Nchi nyingine", create: "Fungua akaunti yangu", signin: "Ingia", forgot: "Nimesahau nenosiri", sendLink: "Nitumie kiungo", sent: "Angalia barua pepe yako. Bonyeza kiungo.", newPassword: "Chagua nenosiri jipya", save: "Hifadhi", saved: "Imehifadhiwa. Sasa ingia.", hello: "Habari, {name}", choose: "Unataka kununua nini?", course1: "Kozi 1", course3: "Kozi 3", course10: "Kozi 10", year: "Kozi zote kwa mwaka mmoja", safe: "Utalipa kwenye ukurasa salama wa malipo. Kisha utarudi hapa.", ready: "Sasa unaweza kujifunza.", learn: "Anza kujifunza", find: "Chagua kozi", paid: "Asante. Umelipa.", unpaid: "Malipo hayajakamilika. Unaweza kujaribu tena.", again: "Jaribu tena", out: "Si wewe? Toka", eName: "Andika jina lako.", eEmail: "Andika barua pepe yako.", ePlace: "Chagua nchi yako.", eExists: "Barua pepe hiyo tayari ina akaunti. Ingia.", eWrong: "Barua pepe au nenosiri si sahihi.", eLink: "Kiungo hicho kimepitwa na wakati. Omba kipya.", eBusy: "Haikufanikiwa. Angalia intaneti yako kisha jaribu tena." },
    ha: { stop: "Daina karantawa", back: "Koma darasina", all: "Duk kwasa-kwasai", listen: "Karanta min", wait: "Jira kaɗan…", start: "Shiga don koyo tare da malaminka", isNew: "Ni sabo ne", have: "Ina da asusu", name: "Sunanka", email: "Imel ɗinka", password: "Kalmar sirrinka", rule: "Yi amfani da haruffa ko lambobi 8 ko fiye.", show: "Nuna kalmar sirri", where: "A ina kake zama?", pick: "Zaɓi ƙasarka", other: "Wata ƙasa", create: "Buɗe asusuna", signin: "Shiga", forgot: "Na manta kalmar sirri", sendLink: "Aiko min mahaɗi", sent: "Duba imel ɗinka. Danna mahaɗin.", newPassword: "Zaɓi sabuwar kalmar sirri", save: "Ajiye", saved: "An ajiye. Yanzu ka shiga.", hello: "Sannu, {name}", choose: "Me kake son saya?", course1: "Kwas 1", course3: "Kwas 3", course10: "Kwas 10", year: "Duk kwasa-kwasai na shekara ɗaya", safe: "Za ka biya a shafin biyan kuɗi mai tsaro. Sannan ka dawo nan.", ready: "Yanzu za ka iya koyo.", learn: "Fara koyo", find: "Zaɓi kwas", paid: "Na gode. Ka biya.", unpaid: "Ba a gama biyan ba. Za ka iya sake gwadawa.", again: "Sake gwadawa", out: "Ba kai ba ne? Fita", eName: "Rubuta sunanka.", eEmail: "Rubuta imel ɗinka.", ePlace: "Zaɓi ƙasarka.", eExists: "Wannan imel yana da asusu. Ka shiga.", eWrong: "Imel ko kalmar sirri ba daidai ba ne.", eLink: "Wannan mahaɗin ya tsufa. Nemi sabo.", eBusy: "Bai yi aiki ba. Duba intanet ɗinka ka sake gwadawa." },
    yo: { stop: "Dá kíkà dúró", back: "Padà sí ẹ̀kọ́ mi", all: "Gbogbo ẹ̀kọ́", listen: "Kà á fún mi", wait: "Dúró díẹ̀…", start: "Wọlé láti kọ́ pẹ̀lú olùkọ́ rẹ", isNew: "Mo jẹ́ ẹni tuntun", have: "Mo ní àkáǹtì", name: "Orúkọ rẹ", email: "Ímeèlì rẹ", password: "Ọ̀rọ̀ aṣínà rẹ", rule: "Lo lẹ́tà tàbí nọ́mbà 8 tàbí jù bẹ́ẹ̀ lọ.", show: "Fi ọ̀rọ̀ aṣínà hàn", where: "Ibo ni o ń gbé?", pick: "Yan orílẹ̀-èdè rẹ", other: "Orílẹ̀-èdè mìíràn", create: "Ṣí àkáǹtì mi", signin: "Wọlé", forgot: "Mo gbàgbé ọ̀rọ̀ aṣínà mi", sendLink: "Fi ìjápọ̀ ránṣẹ́ sí mi", sent: "Wo ímeèlì rẹ. Tẹ ìjápọ̀ inú rẹ̀.", newPassword: "Yan ọ̀rọ̀ aṣínà tuntun", save: "Fi pamọ́", saved: "A ti fi pamọ́. Wọlé báyìí.", hello: "Báwo, {name}", choose: "Kí ni o fẹ́ rà?", course1: "Ẹ̀kọ́ 1", course3: "Ẹ̀kọ́ 3", course10: "Ẹ̀kọ́ 10", year: "Gbogbo ẹ̀kọ́ fún ọdún kan", safe: "O máa sanwó lórí ojú-ìwé ìsanwó tó ní ààbò. Lẹ́yìn náà o máa padà síbí.", ready: "O lè kọ́ ẹ̀kọ́ báyìí.", learn: "Bẹ̀rẹ̀ ẹ̀kọ́", find: "Yan ẹ̀kọ́ kan", paid: "O ṣeun. O ti sanwó.", unpaid: "Ìsanwó kò tíì parí. O lè tún gbìyànjú.", again: "Tún gbìyànjú", out: "Kì í ṣe ìwọ? Jáde", eName: "Kọ orúkọ rẹ.", eEmail: "Kọ ímeèlì rẹ.", ePlace: "Yan orílẹ̀-èdè rẹ.", eExists: "Ímeèlì yìí ti ní àkáǹtì. Wọlé.", eWrong: "Ímeèlì tàbí ọ̀rọ̀ aṣínà kò tọ́.", eLink: "Ìjápọ̀ yìí ti pẹ́ jù. Béèrè fún tuntun.", eBusy: "Kò ṣiṣẹ́. Ṣàyẹ̀wò íńtánẹ́ẹ̀tì rẹ kí o tún gbìyànjú." },
    ig: { stop: "Kwụsị ịgụ", back: "Laghachi n'ihe ọmụmụ m", all: "Ọmụmụ ihe niile", listen: "Gụọrọ m ya", wait: "Chere ntakịrị…", start: "Banye ka gị na onye nkuzi gị mụọ", isNew: "Abụ m onye ọhụrụ", have: "Enwere m akaụntụ", name: "Aha gị", email: "Email gị", password: "Okwuntughe gị", rule: "Jiri mkpụrụedemede ma ọ bụ ọnụọgụ 8 ma ọ bụ karịa.", show: "Gosi okwuntughe", where: "Ebee ka ị bi?", pick: "Họrọ obodo gị", other: "Obodo ọzọ", create: "Mepee akaụntụ m", signin: "Banye", forgot: "Echefuru m okwuntughe", sendLink: "Zitere m njikọ", sent: "Lelee email gị. Pịa njikọ dị na ya.", newPassword: "Họrọ okwuntughe ọhụrụ", save: "Chekwaa", saved: "Echekwala ya. Banye ugbu a.", hello: "Nnọọ, {name}", choose: "Gịnị ka ị chọrọ ịzụ?", course1: "Ọmụmụ 1", course3: "Ọmụmụ 3", course10: "Ọmụmụ 10", year: "Ọmụmụ niile ruo otu afọ", safe: "Ị ga-akwụ ụgwọ n'ibe ịkwụ ụgwọ echekwara. Mgbe ahụ ị ga-alọta ebe a.", ready: "Ị nwere ike ịmụ ugbu a.", learn: "Bido ịmụ", find: "Họrọ ọmụmụ", paid: "Daalụ. Ị kwụọla ụgwọ.", unpaid: "Ịkwụ ụgwọ agwụbeghị. Ị nwere ike ịnwa ọzọ.", again: "Nwaa ọzọ", out: "Ọ bụghị gị? Pụọ", eName: "Dee aha gị.", eEmail: "Dee email gị.", ePlace: "Họrọ obodo gị.", eExists: "Email ahụ nwere akaụntụ. Banye.", eWrong: "Email ma ọ bụ okwuntughe ezighi ezi.", eLink: "Njikọ ahụ emeela ochie. Rịọ nke ọhụrụ.", eBusy: "Ọ rụghị ọrụ. Lelee ịntanetị gị wee nwaa ọzọ." },
    ar: { stop: "أوقف القراءة", back: "العودة إلى درسي", all: "كل الدورات", listen: "اقرأه لي", wait: "انتظر قليلًا…", start: "سجّل الدخول لتتعلّم مع معلّمك", isNew: "أنا جديد", have: "لديّ حساب", name: "اسمك", email: "بريدك الإلكتروني", password: "كلمة المرور", rule: "استخدم 8 أحرف أو أرقام أو أكثر.", show: "أظهر كلمة المرور", where: "أين تعيش؟", pick: "اختر بلدك", other: "بلد آخر", create: "أنشئ حسابي", signin: "دخول", forgot: "نسيت كلمة المرور", sendLink: "أرسل لي رابطًا", sent: "افتح بريدك واضغط على الرابط.", newPassword: "اختر كلمة مرور جديدة", save: "حفظ", saved: "تم الحفظ. سجّل الدخول الآن.", hello: "مرحبًا، {name}", choose: "ماذا تريد أن تشتري؟", course1: "دورة واحدة", course3: "3 دورات", course10: "10 دورات", year: "كل الدورات لمدة سنة", safe: "ستدفع في صفحة دفع آمنة، ثم تعود إلى هنا.", ready: "يمكنك أن تتعلّم الآن.", learn: "ابدأ التعلّم", find: "اختر دورة", paid: "شكرًا. تم الدفع.", unpaid: "لم يكتمل الدفع. يمكنك المحاولة مرة أخرى.", again: "حاول مرة أخرى", out: "لست أنت؟ تسجيل الخروج", eName: "اكتب اسمك.", eEmail: "اكتب بريدك الإلكتروني.", ePlace: "اختر بلدك.", eExists: "هذا البريد له حساب. سجّل الدخول.", eWrong: "البريد أو كلمة المرور غير صحيحة.", eLink: "هذا الرابط قديم. اطلب رابطًا جديدًا.", eBusy: "لم ينجح. تحقق من الإنترنت وحاول مرة أخرى." },
    am: { stop: "ማንበብ አቁም", back: "ወደ ትምህርቴ ተመለስ", all: "ሁሉም ኮርሶች", listen: "አንብብልኝ", wait: "ትንሽ ይጠብቁ…", start: "ከአስተማሪዎ ጋር ለመማር ይግቡ", isNew: "አዲስ ነኝ", have: "መለያ አለኝ", name: "ስምዎ", email: "ኢሜይልዎ", password: "የይለፍ ቃልዎ", rule: "8 ወይም ከዚያ በላይ ፊደል ወይም ቁጥር ይጠቀሙ።", show: "የይለፍ ቃሉን አሳይ", where: "የት ይኖራሉ?", pick: "አገርዎን ይምረጡ", other: "ሌላ አገር", create: "መለያዬን ክፈት", signin: "ግባ", forgot: "የይለፍ ቃሌን ረሳሁ", sendLink: "አገናኝ ላክልኝ", sent: "ኢሜይልዎን ይመልከቱ። አገናኙን ይጫኑ።", newPassword: "አዲስ የይለፍ ቃል ይምረጡ", save: "አስቀምጥ", saved: "ተቀምጧል። አሁን ይግቡ።", hello: "ሰላም፣ {name}", choose: "ምን መግዛት ይፈልጋሉ?", course1: "1 ኮርስ", course3: "3 ኮርሶች", course10: "10 ኮርሶች", year: "ሁሉም ኮርሶች ለአንድ ዓመት", safe: "ደህንነቱ በተጠበቀ የክፍያ ገጽ ይከፍላሉ። ከዚያ ወደዚህ ይመለሳሉ።", ready: "አሁን መማር ይችላሉ።", learn: "መማር ጀምር", find: "ኮርስ ይምረጡ", paid: "እናመሰግናለን። ከፍለዋል።", unpaid: "ክፍያው አልተጠናቀቀም። እንደገና መሞከር ይችላሉ።", again: "እንደገና ሞክር", out: "እርስዎ አይደሉም? ውጣ", eName: "ስምዎን ይጻፉ።", eEmail: "ኢሜይልዎን ይጻፉ።", ePlace: "አገርዎን ይምረጡ።", eExists: "ይህ ኢሜይል መለያ አለው። ይግቡ።", eWrong: "ኢሜይሉ ወይም የይለፍ ቃሉ ትክክል አይደለም።", eLink: "ይህ አገናኝ አርጅቷል። አዲስ ይጠይቁ።", eBusy: "አልሰራም። ኢንተርኔትዎን ያረጋግጡና እንደገና ይሞክሩ።" }
  };
  // The countries Koach Learn's prices know by name (the value kept with the account is the English name), shown in the reader's own language.
  const COUNTRIES = { US: "United States", CA: "Canada", GB: "United Kingdom", NG: "Nigeria", KE: "Kenya", GH: "Ghana", ET: "Ethiopia", TZ: "Tanzania", UG: "Uganda", RW: "Rwanda", NE: "Niger", CM: "Cameroon", SN: "Senegal", CI: "Cote d'Ivoire", ML: "Mali", BF: "Burkina Faso", BJ: "Benin", TG: "Togo", GN: "Guinea", SL: "Sierra Leone", LR: "Liberia", GM: "Gambia", TD: "Chad", CD: "Democratic Republic of the Congo", CG: "Congo", BI: "Burundi", SO: "Somalia", SD: "Sudan", SS: "South Sudan", ER: "Eritrea", DJ: "Djibouti", MW: "Malawi", ZM: "Zambia", ZW: "Zimbabwe", MZ: "Mozambique", AO: "Angola", MG: "Madagascar", ZA: "South Africa", NA: "Namibia", BW: "Botswana", LS: "Lesotho", SZ: "Eswatini", MU: "Mauritius", GA: "Gabon", CF: "Central African Republic", EG: "Egypt", MA: "Morocco", DZ: "Algeria", TN: "Tunisia", LY: "Libya", JO: "Jordan", LB: "Lebanon", IQ: "Iraq", TR: "Turkey", YE: "Yemen", AF: "Afghanistan", PK: "Pakistan", BD: "Bangladesh", NP: "Nepal", MX: "Mexico", BR: "Brazil", AR: "Argentina", CL: "Chile", CO: "Colombia", PE: "Peru", EC: "Ecuador", BO: "Bolivia", PY: "Paraguay", UY: "Uruguay", VE: "Venezuela", GT: "Guatemala", HN: "Honduras", SV: "El Salvador", NI: "Nicaragua", CR: "Costa Rica", PA: "Panama", DO: "Dominican Republic", CU: "Cuba", JM: "Jamaica", HT: "Haiti", FR: "France", DE: "Germany", ES: "Spain", IT: "Italy", PT: "Portugal", NL: "Netherlands", BE: "Belgium", CH: "Switzerland", SE: "Sweden", NO: "Norway", IE: "Ireland", AU: "Australia", NZ: "New Zealand", AE: "United Arab Emirates", SA: "Saudi Arabia", QA: "Qatar", KW: "Kuwait", IN: "India" };
  const ZONES = { "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Africa/Accra": "GH", "Africa/Addis_Ababa": "ET", "Africa/Dar_es_Salaam": "TZ", "Africa/Kampala": "UG", "Africa/Kigali": "RW", "Africa/Niamey": "NE", "Africa/Douala": "CM", "Africa/Dakar": "SN", "Africa/Abidjan": "CI", "Africa/Kinshasa": "CD", "Africa/Johannesburg": "ZA", "Africa/Cairo": "EG", "Africa/Casablanca": "MA", "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US", "America/Mexico_City": "MX", "America/Sao_Paulo": "BR", "America/Bogota": "CO", "Europe/London": "GB", "Europe/Paris": "FR", "Europe/Madrid": "ES" };

  const $ = id => document.getElementById(id);
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* this browser keeps nothing */ } } };
  const keep = { get: k => { try { return sessionStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (_) { /* nothing kept */ } }, drop: k => { try { sessionStorage.removeItem(k); } catch (_) { /* nothing kept */ } } };

  const asked = new URLSearchParams(location.hash.slice(1));
  const has = code => Object.prototype.hasOwnProperty.call(TEXT, code || "");
  const lang = has(asked.get("lang")) ? asked.get("lang") : has(store.get("lang")) ? store.get("lang") : "en";
  const course = /^[a-z0-9]+(-[a-z0-9]+)+$/.test(asked.get("course") || "") ? asked.get("course") : "";
  const T = TEXT[lang];
  const reset = { token: asked.get("reset") || "", email: asked.get("email") || "" };
  const provider = asked.get("paid") || "", reference = asked.get("ref") || "";
  if ((provider === "stripe" || provider === "paystack") && /^[A-Za-z0-9_]{6,120}$/.test(reference)) keep.set("kl-paid", JSON.stringify({ provider, reference }));
  // (the address is left clean: no reset code and no payment number stays on the screen or in the history)
  history.replaceState(null, "", `${location.pathname}#lang=${lang}${course ? `&course=${course}` : ""}`);
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  const lessonPage = () => (course ? `learn.html#lang=${lang}&course=${course}` : `./#lang=${lang}`);

  async function ask(method, path, body) {
    try {
      const r = await fetch(API + path, { method, credentials: "include", headers: body ? { "content-type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(40000) });
      return { status: r.status, json: await r.json().catch(() => ({})) };
    } catch (_) { return { status: 0, json: {} }; }
  }

  // ---- read the screen aloud in Kyro's own voice: the screen's words are recordings kept with the site, a price is said by Kyro's server ----
  let recorded = {};
  fetch(`voice/${lang}.json`).then(r => (r.ok ? r.json() : {})).then(list => { recorded = list; }).catch(() => {});
  const listenLabel = text => { $("listen").textContent = text; };
  function readAloud() {
    if (!window.klReader) return;
    if (window.klReader.on) { window.klReader.stop(); return; }
    const words = [...$("screen").querySelectorAll("h1, p, label span, button:not(.plan), a.big, button.plan span, button.plan strong")];
    const urls = words.map(node => {
      const said = node.textContent.trim();
      if (!said) return "";
      if (node.tagName === "STRONG") return `${API}/api/koachlearn/read.mp3?lang=${lang}&price=${encodeURIComponent(said)}`;
      return recorded[said] ? `voice/${lang}/${recorded[said]}` : "";
    }).filter(Boolean);
    listenLabel(T.stop);
    window.klReader.play(urls, null, { done: () => listenLabel(T.listen), failed: () => listenLabel(T.listen) });
    if (!urls.length) listenLabel(T.listen);
  }

  // ---- the screens ----
  function screen(title, ...parts) {
    window.klReader?.stop();
    const box = $("screen");
    box.textContent = "";
    const h = el("h1", title); h.tabIndex = -1;
    box.append(h, ...parts.filter(Boolean));
    h.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  const button = (label, run, cls = "big") => { const b = el("button", label, cls); b.type = "button"; b.addEventListener("click", run); return b; };
  const link = (label, href, cls = "big") => { const a = el("a", label, cls); a.href = href; return a; };
  const note = text => el("p", text, "note");
  const problem = () => { const p = el("p", "", "problem"); p.setAttribute("role", "alert"); return p; };

  function field(label, type, autocomplete, value = "") {
    const wrap = el("label", null, "field");
    const input = el("input"); input.type = type; input.autocomplete = autocomplete; input.value = value;
    if (type === "email") { input.autocapitalize = "none"; input.spellcheck = false; input.dir = "ltr"; }
    wrap.append(el("span", label), input);
    return { wrap, input };
  }
  function passwordField(label, autocomplete) {
    const f = field(label, "password", autocomplete);
    const tick = el("input"); tick.type = "checkbox";
    tick.addEventListener("change", () => { f.input.type = tick.checked ? "text" : "password"; });
    const show = el("label", null, "show"); show.append(tick, el("span", T.show));
    return { ...f, show };
  }
  function countryField() {
    const wrap = el("label", null, "field");
    const select = el("select");
    let names = null;
    try { names = new Intl.DisplayNames([lang], { type: "region" }); } catch (_) { /* English names */ }
    const shown = Object.entries(COUNTRIES).map(([code, english]) => ({ english, label: (names && names.of(code)) || english })).sort((a, b) => a.label.localeCompare(b.label, lang));
    for (const item of [{ english: "", label: T.pick }, ...shown, { english: "Other", label: T.other }]) { const o = el("option", item.label); o.value = item.english; select.append(o); }
    const region = (navigator.language || "").split("-")[1];
    let zone = ""; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (_) { /* no guess */ }
    select.value = COUNTRIES[ZONES[zone]] || COUNTRIES[String(region || "").toUpperCase()] || "";
    wrap.append(el("span", T.where), select);
    return { wrap, input: select };
  }
  // A form with one big button. `send` returns the words for what went wrong, or "" when it has moved on.
  function form(label, fields, send) {
    const f = el("form"); f.noValidate = true;
    const wrong = problem();
    const go = el("button", label, "big"); go.type = "submit";
    f.append(...fields, wrong, go);
    f.addEventListener("submit", async e => {
      e.preventDefault();
      if (go.disabled) return;
      go.disabled = true; go.textContent = T.wait; wrong.textContent = "";
      const said = await send();
      go.disabled = false; go.textContent = label; wrong.textContent = said || "";
    });
    return f;
  }
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  function startScreen() {
    screen(T.start, button(T.isNew, createScreen), button(T.have, () => signinScreen(), "big second"));
  }
  function createScreen() {
    const name = field(T.name, "text", "name"), email = field(T.email, "email", "username"), pass = passwordField(T.password, "new-password"), where = countryField();
    screen(T.isNew, form(T.create, [name.wrap, email.wrap, pass.wrap, note(T.rule), pass.show, where.wrap], async () => {
      if (!name.input.value.trim()) return T.eName;
      if (!emailOk(email.input.value)) return T.eEmail;
      if (pass.input.value.length < 8) return T.rule;
      if (!where.input.value) return T.ePlace;
      const r = await ask("POST", "/api/koachlearn/signup", { name: name.input.value, email: email.input.value, password: pass.input.value, country: where.input.value, language: lang });
      if (r.status === 201) { await next(); return ""; }
      return r.status === 409 ? T.eExists : r.json.code === "email" ? T.eEmail : r.json.code === "password" ? T.rule : T.eBusy;
    }), button(T.have, () => signinScreen(), "plain"));
  }
  function signinScreen(message) {
    const email = field(T.email, "email", "username"), pass = passwordField(T.password, "current-password");
    screen(T.signin, message ? note(message) : null, form(T.signin, [email.wrap, pass.wrap, pass.show], async () => {
      if (!emailOk(email.input.value)) return T.eEmail;
      const r = await ask("POST", "/api/koachlearn/signin", { email: email.input.value, password: pass.input.value });
      if (r.status === 200) { await next(); return ""; }
      return r.status === 401 || r.status === 400 ? T.eWrong : T.eBusy;
    }), button(T.forgot, forgotScreen, "plain"), button(T.isNew, createScreen, "plain"));
  }
  function forgotScreen() {
    const email = field(T.email, "email", "username");
    screen(T.forgot, form(T.sendLink, [email.wrap], async () => {
      if (!emailOk(email.input.value)) return T.eEmail;
      const r = await ask("POST", "/api/koachlearn/forgot", { email: email.input.value, language: lang });
      if (r.status !== 200) return T.eBusy;
      screen(T.sent, button(T.signin, () => signinScreen(), "big second"));
      return "";
    }), button(T.signin, () => signinScreen(), "plain"));
  }
  function resetScreen() {
    const pass = passwordField(T.newPassword, "new-password");
    screen(T.newPassword, form(T.save, [pass.wrap, note(T.rule), pass.show], async () => {
      if (pass.input.value.length < 8) return T.rule;
      const r = await ask("POST", "/api/koachlearn/reset", { email: reset.email, token: reset.token, newPassword: pass.input.value });
      if (r.status === 200) { signinScreen(T.saved); return ""; }
      return r.status === 400 ? T.eLink : T.eBusy;
    }), button(T.forgot, forgotScreen, "plain"));
  }
  async function plansScreen(me, message) {
    const r = await ask("GET", `/api/nexus/runtime/koachlearn/site/prices?lang=${lang}`);
    if (r.status !== 200 || !Array.isArray(r.json.plans)) return troubleScreen();
    const wrong = problem();
    // (two buttons with the same price would only puzzle: where a whole year costs no more than ten courses, the year is the one offered)
    const year = r.json.plans.find(plan => plan.id === "year");
    const cards = r.json.plans.filter(plan => T[plan.id] && !(plan.id === "course10" && year && year.amount <= plan.amount)).map(plan => {
      const b = button("", async () => {
        cards.forEach(c => { c.disabled = true; }); wrong.textContent = T.wait;
        const bought = await ask("POST", "/api/nexus/runtime/koachlearn/site/buy", { plan: plan.id, lang });
        let to = null; try { to = new URL(bought.json.url); } catch (_) { to = null; }
        // (only the payment companies' own pages, in this same window)
        if (bought.status === 200 && to && to.protocol === "https:" && (to.hostname === "checkout.stripe.com" || /(^|\.)paystack\.(com|co)$/.test(to.hostname))) { window.location.assign(to.href); return; }
        cards.forEach(c => { c.disabled = false; }); wrong.textContent = T.eBusy;
      }, "big plan");
      b.append(el("span", T[plan.id]), el("strong", plan.price));
      return b;
    });
    screen(T.choose, me.name ? note(T.hello.replace("{name}", me.name)) : null, message ? note(message) : null, ...cards, wrong, note(T.safe), signOut());
  }
  const signOut = () => button(T.out, async () => { await ask("POST", "/api/koachlearn/signout", {}); startScreen(); }, "plain");
  const troubleScreen = () => screen(T.eBusy, button(T.again, () => next()), link(course ? T.back : T.all, lessonPage(), "big second"));
  const doneScreen = (title, me) => screen(title, link(course ? T.learn : T.find, course ? `${lessonPage()}&kyro=1` : lessonPage()), me && me.name ? note(T.hello.replace("{name}", me.name)) : null, signOut());

  // What this person needs next: sign in, finish a payment, buy, or learn.
  async function next() {
    screen(T.wait);
    const r = await ask("GET", `/api/nexus/runtime/koachlearn/site/me?lang=${lang}&course=${course}`);
    if (r.status !== 200) return troubleScreen();
    const me = r.json;
    let paid = null; try { paid = JSON.parse(keep.get("kl-paid") || "null"); } catch (_) { paid = null; }
    if (!me.signedIn) return paid ? signinScreen(T.signin) : startScreen();
    if (paid) {
      const done = await ask("POST", "/api/nexus/runtime/koachlearn/site/confirm", paid);
      if (done.status !== 200) return troubleScreen();
      keep.drop("kl-paid");
      return done.json.paid ? doneScreen(T.paid, me) : plansScreen(me, T.unpaid);
    }
    // (someone who came to buy sees the prices; someone on their way to a lesson they may study goes straight back to it)
    if (me.canStudy && asked.get("buy") !== "1") {
      if (!course) return doneScreen(T.ready, me); // (nothing to sell to someone who can already learn)
      window.location.replace(`${lessonPage()}&kyro=1`); return undefined;
    }
    return plansScreen(me);
  }

  $("back").textContent = course ? T.back : T.all;
  $("back").href = lessonPage();
  $("listen").textContent = T.listen;
  $("listen").hidden = false;
  $("listen").addEventListener("click", readAloud);
  for (const [code, name] of Object.entries(NAMES)) { const o = el("option", name); o.value = code; $("lang").append(o); }
  $("lang").value = lang;
  $("lang").addEventListener("change", e => { store.set("lang", e.target.value); store.set("kl-cat-lang", e.target.value); history.replaceState(null, "", `${location.pathname}#lang=${e.target.value}${course ? `&course=${course}` : ""}`); location.reload(); });
  if (reset.token && reset.email) resetScreen(); else next();
})();

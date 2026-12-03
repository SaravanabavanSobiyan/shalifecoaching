// ─── Edit contact details here ────────────────────────────────
export const CONTACT = {
  phoneDisplay: "074 270 2752",
  phoneTel: "+94742702752",
  whatsappNumber: "94742702752",
  channel: "https://whatsapp.com/channel/0029Vb70BtKADTOEGTlZcH1K",
  name: "J.P. Shalina",
};

export const waLink = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;

// ─── Copy (English / தமிழ்) ───────────────────────────────────
export const copy = {
  en: {
    nav: { help: "Student support", about: "About", thoughts: "Daily thoughts", community: "Community", contact: "Contact" },
    brand: "Sha Life Coaching & Counselling Centre",
    hero: {
      title: "Every mind needs someone who understands.",
      sub: "Counselling and life coaching for school students, university students and young adults. Calm, confidential, and focused on what matters to you.",
      wa: "Chat on WhatsApp",
      call: "Call now",
      tagline: "Heal. Focus. Rise.",
    },
    students: {
      title: "Student life can feel overwhelming. You don't have to carry it alone.",
      lead: "Choose the support that feels closest to you. We'll show you how a session can help.",
      help: "How we help",
      cta: "Talk about this on WhatsApp",
      msg: (t) => `Hi Shalina, I'm looking for support with: ${t}. I'd like to book a session.`,
      items: [
        { k: "school", t: "School student support", feel: "Lessons, teachers, family expectations and friendships can feel like a lot to manage.", help: "We create a calm space to talk, build confidence and find practical ways to handle school and family life." },
        { k: "university", t: "University student support", feel: "New independence, deadlines and expectations can make university feel lonely or overwhelming.", help: "We help you manage the transition, protect your wellbeing and create routines that work for student life." },
        { k: "motivation", t: "Motivation and goal-setting", feel: "You have goals, but low energy or self-doubt keeps getting in the way.", help: "We turn big goals into clear, small steps and build motivation through routines, accountability and achievable wins." },
        { k: "exam", t: "Exam stress", feel: "Your mind goes blank the night before, and sleep won't come.", help: "We build a study rhythm you can keep, and practise calming techniques for the hours before an exam." },
        { k: "anx", t: "Anxiety and overthinking", feel: "Every small thing turns into a worst-case story.", help: "We learn to spot the thought patterns behind the worry and gently change how you respond to them." },
        { k: "fam", t: "Family and relationship pressure", feel: "You're trying to please everyone and recognise yourself less each month.", help: "We find words for what you need, and practise how to say it with respect for both sides." },
        { k: "career", t: "Career confusion", feel: "Everyone seems to have a plan. You're not sure you picked the right degree.", help: "We separate what you value from what you were told to want, then map small next steps." },
        { k: "lonely", t: "Loneliness and homesickness", feel: "You're surrounded by people and still feel unseen.", help: "A safe place to say it out loud, plus practical ways to build connection at your own pace." },
        { k: "conf", t: "Low confidence and procrastination", feel: "You know what to do, but starting feels impossible.", help: "We look at what's under the delay, usually fear, and use a growth-mindset plan with tiny, doable wins." },
      ],
    },
    about: {
      title: "A quiet space, and a guide who listens first.",
      p1: "Sha Life Coaching & Counselling Centre shares psychology knowledge in plain words and offers guidance for people who want peace of mind.",
      p2: "Behind every smile there may be a pain no one has heard. Our work is to hear it, make sense of it, and help you move forward.",
      founder: "Founder and counsellor",
      list: [
        { t: "Psychology knowledge", d: "Clear explanations of how thoughts, feelings and behaviour connect." },
        { t: "Guidance for peace of mind", d: "Practical steps for calmer days and steadier nights." },
        { t: "Solutions for life problems", d: "Study, family, relationships, choices: we work through them together." },
        { t: "Practices for mental wellbeing", d: "Short exercises you can use daily, on your own." },
      ],
    },
    process: {
      title: "What happens when you reach out",
      steps: [
        { t: "Send a message", d: "Say hello on WhatsApp or call. A few words about what's going on is enough." },
        { t: "Talk it through", d: "A private, unhurried conversation. No judgement, nothing shared without you." },
        { t: "Make a plan", d: "You leave with small steps and exercises that fit your life." },
        { t: "Keep growing", d: "Check in when you need to, and follow the daily thoughts in between." },
      ],
    },
    thoughts: {
      title: "A daily thought to reset your mind",
      next: "Another thought",
      items: [
        "Behind every smile there may be a pain that was never spoken.",
        "Every mind needs understanding.",
        "You are allowed to rest. Resting is part of moving forward.",
        "Feeling anxious doesn't mean you are weak. It means you have been strong for too long.",
        "Small steps still count. Forward only.",
        "You don't have to fix everything today. Just take the next kind step.",
      ],
    },
    community: {
      title: "Join the community",
      sub: "Daily psychology insights, calming practices and encouragement, shared on our WhatsApp channel. Free to follow.",
      cta: "Join the WhatsApp channel",
      tags: ["Psychology facts", "Mindfulness", "Emotional intelligence", "Self-care", "Growth mindset"],
    },
    contact: {
      title: "Ready when you are.",
      sub: "Message or call to start a conversation.",
      wa: "WhatsApp Shalina",
      call: "Call",
      note: "Counselling is not an emergency service. If you or someone near you is in danger or thinking of self-harm, call the national mental health helpline 1333 right away.",
    },
    footer: "Psychology | Motivation | Growth",
    float: "WhatsApp",
  },

  ta: {
    nav: { help: "மாணவர் ஆதரவு", about: "எங்களைப் பற்றி", thoughts: "தினசரி சிந்தனை", community: "சமூகம்", contact: "தொடர்பு" },
    brand: "Sha Life Coaching & Counselling Centre",
    hero: {
      title: "ஒவ்வொரு மனதுக்கும் ஒரு புரிதல் தேவை.",
      sub: "பல்கலைக்கழக மாணவர்கள் மற்றும் இளையோருக்கான உளவளத்துணை மற்றும் வாழ்க்கை வழிகாட்டல். அமைதியாக, இரகசியமாக, உங்கள் மொழியில்.",
      wa: "WhatsApp-ல் பேசுங்கள்",
      call: "அழையுங்கள்",
      tagline: "குணமாகு. கவனம் கொள். எழு.",
    },
    students: {
      title: "பல்கலைக்கழக வாழ்க்கை கடினம். நீங்கள் தனியாகச் சுமக்க வேண்டியதில்லை.",
      lead: "உங்கள் இந்த வாரத்துக்கு மிக நெருக்கமானதைத் தேர்ந்தெடுங்கள். ஒரு அமர்வு எப்படி உதவும் என்று காட்டுகிறோம்.",
      help: "நாங்கள் எப்படி உதவுகிறோம்",
      cta: "WhatsApp-ல் இதைப் பற்றிப் பேசுங்கள்",
      msg: (t) => `வணக்கம் ஷாலினா, நான் ஒரு பல்கலைக்கழக மாணவர். எனக்கு இந்தப் பிரச்சனை உள்ளது: ${t}. ஒரு அமர்வுக்கு நேரம் ஒதுக்க விரும்புகிறேன்.`,
      items: [
        { k: "exam", t: "பரீட்சை அழுத்தம்", feel: "பரீட்சைக்கு முந்தைய இரவு மனம் வெறுமையாகிறது, தூக்கம் வராது.", help: "நீங்கள் தொடரக்கூடிய படிப்பு ஒழுங்கை அமைத்து, பரீட்சைக்கு முன் மனதை அமைதிப்படுத்தும் பயிற்சிகளைச் செய்வோம்." },
        { k: "anx", t: "பதற்றம் மற்றும் அதிகமாக யோசித்தல்", feel: "சிறிய விஷயமும் மோசமான கற்பனையாக மாறுகிறது.", help: "கவலைக்குப் பின்னால் உள்ள சிந்தனை முறைகளை அடையாளம் கண்டு, அவற்றுக்கு நீங்கள் பதிலளிக்கும் விதத்தை மெதுவாக மாற்றுவோம்." },
        { k: "fam", t: "குடும்ப மற்றும் உறவு அழுத்தம்", feel: "எல்லோரையும் மகிழ்விக்க முயன்று, உங்களையே அடையாளம் காண முடியவில்லை.", help: "உங்களுக்கு என்ன தேவை என்பதற்கான வார்த்தைகளைக் கண்டறிந்து, இரு தரப்பையும் மதித்துச் சொல்லப் பழகுவோம்." },
        { k: "career", t: "எதிர்காலம் பற்றிய குழப்பம்", feel: "எல்லோரிடமும் திட்டம் உள்ளது போலத் தெரிகிறது. சரியான பாடத்தைத் தேர்ந்தெடுத்தேனா என்று தெரியவில்லை.", help: "நீங்கள் மதிப்பதையும் உங்களுக்குச் சொல்லப்பட்டதையும் பிரித்து, சிறிய அடுத்த படிகளை வரைவோம்." },
        { k: "lonely", t: "தனிமை மற்றும் வீட்டு ஏக்கம்", feel: "மக்கள் சூழ இருந்தும் யாரும் உங்களைப் புரிந்துகொள்ளவில்லை என்ற உணர்வு.", help: "மனதில் உள்ளதைச் சத்தமாகச் சொல்ல ஒரு பாதுகாப்பான இடம், உங்கள் வேகத்தில் உறவுகளை உருவாக்கும் நடைமுறை வழிகளும்." },
        { k: "conf", t: "தன்னம்பிக்கைக் குறைவு மற்றும் தள்ளிப்போடுதல்", feel: "என்ன செய்ய வேண்டும் என்று தெரியும், ஆனால் தொடங்க முடியவில்லை.", help: "தாமதத்தின் அடியில் உள்ளது, பெரும்பாலும் பயம். வளர்ச்சி மனப்பான்மையுடன் சிறிய, செய்யக்கூடிய வெற்றிகளுக்கான திட்டம் அமைப்போம்." },
      ],
    },
    about: {
      title: "ஒரு அமைதியான இடம், முதலில் கேட்கும் வழிகாட்டி.",
      p1: "Sha Life Coaching & Counselling Centre உளவியல் அறிவை எளிய சொற்களில் பகிர்ந்து, மன அமைதி தேடுவோருக்கு வழிகாட்டுகிறது.",
      p2: "ஒவ்வொரு சிரிப்பின் பின்னாலும் யாரும் கேட்காத ஒரு வலி இருக்கலாம். அதைக் கேட்டு, புரிந்துகொண்டு, முன்னேற உதவுவதே எங்கள் பணி.",
      founder: "நிறுவனர் மற்றும் ஆலோசகர்",
      list: [
        { t: "உளவியல் அறிவு", d: "எண்ணங்கள், உணர்வுகள், நடத்தை எப்படி இணைந்துள்ளன என்பதற்கான தெளிவான விளக்கம்." },
        { t: "மன அமைதிக்கான வழிகாட்டல்", d: "அமைதியான பகல்களுக்கும் நிம்மதியான இரவுகளுக்கும் நடைமுறை படிகள்." },
        { t: "வாழ்க்கைப் பிரச்சனைகளுக்கான தீர்வுகள்", d: "படிப்பு, குடும்பம், உறவுகள், முடிவுகள். சேர்ந்து தீர்வு காண்போம்." },
        { t: "மனநலப் பயிற்சிகள்", d: "நீங்களே தினமும் செய்யக்கூடிய சிறிய பயிற்சிகள்." },
      ],
    },
    process: {
      title: "தொடர்பு கொண்டால் என்ன நடக்கும்",
      steps: [
        { t: "செய்தி அனுப்புங்கள்", d: "WhatsApp-ல் வணக்கம் சொல்லுங்கள் அல்லது அழையுங்கள். என்ன நடக்கிறது என்று சில வார்த்தைகள் போதும்." },
        { t: "பேசுங்கள்", d: "தனிப்பட்ட, அவசரமில்லாத உரையாடல். தீர்ப்பு இல்லை, உங்கள் அனுமதியின்றி எதுவும் பகிரப்படாது." },
        { t: "திட்டமிடுங்கள்", d: "உங்கள் வாழ்க்கைக்குப் பொருந்தும் சிறிய படிகளுடனும் பயிற்சிகளுடனும் செல்வீர்கள்." },
        { t: "வளருங்கள்", d: "தேவையான போது மீண்டும் தொடர்பு கொள்ளுங்கள், இடையில் தினசரி சிந்தனைகளைப் பின்தொடருங்கள்." },
      ],
    },
    thoughts: {
      title: "மனதை மீட்டமைக்க ஒரு தினசரி சிந்தனை",
      next: "இன்னொரு சிந்தனை",
      items: [
        "ஒவ்வொரு சிரிப்பின் பின்னாலும் சொல்லப்படாத ஒரு வலி இருக்கலாம்.",
        "ஒவ்வொரு மனதுக்கும் ஒரு புரிதல் தேவை.",
        "நீங்கள் ஓய்வெடுக்க உரிமை உண்டு. ஓய்வும் முன்னேற்றத்தின் ஒரு பகுதி.",
        "பதற்றமாக உணர்வது பலவீனம் அல்ல. நீண்ட நாட்களாக நீங்கள் வலிமையாக இருந்தீர்கள் என்று அர்த்தம்.",
        "சிறிய படிகளும் கணக்கில் வரும். முன்னோக்கி மட்டும்.",
        "இன்றே எல்லாவற்றையும் சரிசெய்ய வேண்டியதில்லை. அடுத்த அன்பான படியை எடுத்து வையுங்கள்.",
      ],
    },
    community: {
      title: "சமூகத்தில் இணையுங்கள்",
      sub: "தினசரி உளவியல் தகவல்கள், அமைதிப் பயிற்சிகள், ஊக்கம். எங்கள் WhatsApp சேனலில் இலவசமாகப் பகிரப்படுகிறது.",
      cta: "WhatsApp சேனலில் இணையுங்கள்",
      tags: ["உளவியல் தகவல்கள்", "மனநிறைவு பயிற்சி", "உணர்வு நுண்ணறிவு", "சுய பராமரிப்பு", "வளர்ச்சி மனப்பான்மை"],
    },
    contact: {
      title: "நீங்கள் தயாரானதும் நாங்கள் தயார்.",
      sub: "உரையாடலைத் தொடங்க செய்தி அனுப்புங்கள் அல்லது அழையுங்கள்.",
      wa: "ஷாலினாவுடன் WhatsApp",
      call: "அழைப்பு",
      note: "உளவளத்துணை அவசர சேவை அல்ல. நீங்கள் அல்லது உங்களுக்கு அருகில் உள்ளவர் ஆபத்தில் இருந்தாலோ தன்னைத் தானே காயப்படுத்த நினைத்தாலோ, உடனடியாக தேசிய மனநல உதவி எண் 1333 அல்லது உங்கள் அவசர உதவி எண்ணை அழையுங்கள்.",
    },
    footer: "Psychology | Motivation | Growth",
    float: "WhatsApp",
  },
};

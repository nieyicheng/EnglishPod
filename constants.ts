import { Episode } from "./types";

export const EPISODES_DATA: Episode[] = [
  {
    "id": "B0001",
    "title": "Difficult Customer",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Good evening. My name is Fabio, I'll be your waiter for tonight. May I take your order?",
        "patternIds": [
          "B0001-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "No, I'm still working on it. This menu is not even in English. What's good here?",
        "patternIds": [
          "B0001-P2",
          "B0001-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "For you sir, I would recommend spaghetti and meatballs.",
        "patternIds": [
          "B0001-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Does it come with coke and fries?",
        "patternIds": [
          "B0001-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "It comes with either soup or salad and a complimentary glass of wine, Sir."
      },
      {
        "speaker": "B",
        "text": "I'll go with the spaghetti and meatballs, salad and the wine.",
        "patternIds": [
          "B0001-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Excellent choice, your order will be ready soon."
      },
      {
        "speaker": "B",
        "text": "How soon is soon?",
        "patternIds": [
          "B0001-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Twenty minutes?"
      },
      {
        "speaker": "B",
        "text": "You know what? I'll just go grab a burger across the street.",
        "patternIds": [
          "B0001-P6",
          "B0001-P9"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "still working on",
        "type": "Phrase",
        "def": "not yet completed; still needing more time"
      },
      {
        "term": "would recommend",
        "type": "Phrase",
        "def": "would suggest as a good choice"
      },
      {
        "term": "complimentary",
        "type": "Adjective",
        "def": "provided free of charge"
      },
      {
        "term": "go with",
        "type": "Phrasal verb",
        "def": "choose or select"
      },
      {
        "term": "grab",
        "type": "Verb",
        "def": "get something quickly"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0001-P1",
        "text": "May I take your order?",
        "meaningZh": "我可以为您点餐了吗？",
        "usageZh": "服务员礼貌询问顾客是否准备点餐。",
        "examples": [
          "May I take your name?",
          "May I take your coat?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "restaurant",
          "service"
        ]
      },
      {
        "id": "B0001-P2",
        "text": "I'm still working on it",
        "meaningZh": "我还在看/还没决定。",
        "usageZh": "表示还需要一点时间做决定。",
        "examples": [
          "I'm still working on the report.",
          "We're still working on the plan."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "decision",
          "delay"
        ]
      },
      {
        "id": "B0001-P3",
        "text": "I would recommend",
        "meaningZh": "我会推荐……",
        "usageZh": "礼貌提出建议，比 I recommend 更委婉。",
        "examples": [
          "I would recommend the chicken.",
          "I would recommend taking a taxi."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "suggestion"
        ]
      },
      {
        "id": "B0001-P4",
        "text": "Does it come with",
        "meaningZh": "它附带……吗？",
        "usageZh": "询问某个商品、套餐或服务是否包含某物。",
        "examples": [
          "Does it come with breakfast?",
          "Does it come with a charger?"
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "question",
          "shopping"
        ]
      },
      {
        "id": "B0001-P5",
        "text": "I'll go with",
        "meaningZh": "我选……",
        "usageZh": "做选择时自然地表达决定。",
        "examples": [
          "I'll go with the blue one.",
          "I'll go with your suggestion."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "choice"
        ]
      },
      {
        "id": "B0001-P6",
        "text": "I'll just go grab",
        "meaningZh": "我还是去随便买/拿……吧。",
        "usageZh": "临时改变主意，表达快速去买或拿东西。",
        "examples": [
          "I'll just go grab a coffee.",
          "I'll just go grab my bag."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "casual",
          "decision"
        ]
      },
      {
        "id": "B0001-P7",
        "text": "What's good here?",
        "meaningZh": "这里什么比较好？",
        "usageZh": "在餐厅或陌生场景中询问推荐选项。",
        "examples": [
          "What's good here?",
          "What's good on the menu?"
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "restaurant",
          "recommendation"
        ]
      },
      {
        "id": "B0001-P8",
        "text": "How soon is soon?",
        "meaningZh": "“很快”到底是多快？",
        "usageZh": "追问模糊时间，让对方给出更具体的时间。",
        "examples": [
          "How soon is soon?",
          "How soon can you finish it?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "time",
          "clarification"
        ]
      },
      {
        "id": "B0001-P9",
        "text": "You know what?",
        "meaningZh": "你知道吗？/算了，我决定……",
        "usageZh": "口语中用来转折、改变主意或引出决定。",
        "examples": [
          "You know what? I'll call her.",
          "You know what? Let's leave now."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "transition",
          "casual"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "fast food",
        "type": "Phrase",
        "def": "food prepared and served quickly"
      },
      {
        "term": "impatient",
        "type": "Adjective",
        "def": "uncomfortable with waiting"
      },
      {
        "term": "fancy",
        "type": "Adjective",
        "def": "expensive, stylish, or elaborate"
      },
      {
        "term": "casual",
        "type": "Adjective",
        "def": "relaxed and informal"
      }
    ]
  },
  {
    "id": "B0002",
    "title": "Calling In Sick",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hello, Daniel speaking, how may I help you?",
        "patternIds": [
          "B0002-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Hi, Daniel, Julie here."
      },
      {
        "speaker": "A",
        "text": "Hi, Julie, how are you?"
      },
      {
        "speaker": "B",
        "text": "Actually, I'm feeling quite ill today.",
        "patternIds": [
          "B0002-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "I'm sorry to hear that. What's wrong?",
        "patternIds": [
          "B0002-P3",
          "B0002-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "I think I'm coming down with the flu. I have a headache, a sore throat a runny nose and I'm feeling slightly feverish.",
        "patternIds": [
          "B0002-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "I see... so you're calling in sick?",
        "patternIds": [
          "B0002-P5"
        ]
      },
      {
        "speaker": "B",
        "text": "Yes, I was hoping to take the day off to recover.",
        "patternIds": [
          "B0002-P6",
          "B0002-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "OK, then. Try and get some rest.",
        "patternIds": [
          "B0002-P9"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "was hoping",
        "type": "Phrase",
        "def": "used to make a polite request or express a wish"
      },
      {
        "term": "calling in sick",
        "type": "Phrase",
        "def": "telling work that you cannot come because you are ill"
      },
      {
        "term": "coming down with",
        "type": "Phrase",
        "def": "beginning to become ill with something"
      },
      {
        "term": "quite ill",
        "type": "Phrase",
        "def": "very sick"
      },
      {
        "term": "how may I help you?",
        "type": "Polite expression",
        "def": "a polite offer to help someone"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0002-P1",
        "text": "how may I help you?",
        "meaningZh": "请问我能帮您什么？",
        "usageZh": "电话或服务场景中的礼貌开场。",
        "examples": [
          "Good morning, how may I help you?",
          "Customer service, how may I help you?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "phone",
          "service"
        ]
      },
      {
        "id": "B0002-P2",
        "text": "I'm feeling quite ill",
        "meaningZh": "我感觉很不舒服。",
        "usageZh": "说明身体状态，比 I am sick 更具体自然。",
        "examples": [
          "I'm feeling quite tired today.",
          "I'm feeling a little better now."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "health"
        ]
      },
      {
        "id": "B0002-P3",
        "text": "I'm sorry to hear that",
        "meaningZh": "听到这个我很遗憾。",
        "usageZh": "回应别人坏消息时表达关心。",
        "examples": [
          "I'm sorry to hear that you lost your wallet.",
          "I'm sorry to hear that you're not well."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "empathy"
        ]
      },
      {
        "id": "B0002-P4",
        "text": "I'm coming down with",
        "meaningZh": "我好像得了……",
        "usageZh": "描述快要生病或刚开始出现症状。",
        "examples": [
          "I'm coming down with a cold.",
          "She is coming down with the flu."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "health"
        ]
      },
      {
        "id": "B0002-P5",
        "text": "calling in sick",
        "meaningZh": "打电话请病假。",
        "usageZh": "工作场景中说明因病不能上班。",
        "examples": [
          "She is calling in sick today.",
          "I need to call in sick."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "work",
          "phone"
        ]
      },
      {
        "id": "B0002-P6",
        "text": "I was hoping to",
        "meaningZh": "我想/我希望能……",
        "usageZh": "委婉提出请求。",
        "examples": [
          "I was hoping to leave early today.",
          "I was hoping to ask you a favor."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "request"
        ]
      },
      {
        "id": "B0002-P7",
        "text": "What's wrong?",
        "meaningZh": "怎么了？哪里不舒服？",
        "usageZh": "询问对方的问题或身体状况。",
        "examples": [
          "What's wrong? You look upset.",
          "What's wrong with your computer?"
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "question",
          "health"
        ]
      },
      {
        "id": "B0002-P8",
        "text": "take the day off",
        "meaningZh": "请一天假/休一天。",
        "usageZh": "说明因为生病或私事不工作。",
        "examples": [
          "I need to take the day off.",
          "Can I take the afternoon off?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "work",
          "leave"
        ]
      },
      {
        "id": "B0002-P9",
        "text": "get some rest",
        "meaningZh": "好好休息一下。",
        "usageZh": "建议病人或疲惫的人休息。",
        "examples": [
          "Go home and get some rest.",
          "You should get some rest tonight."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "health",
          "advice"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "make it into work",
        "type": "Phrase",
        "def": "be able to go to work"
      },
      {
        "term": "sick day",
        "type": "Noun phrase",
        "def": "a day away from work because of illness"
      },
      {
        "term": "impolite",
        "type": "Adjective",
        "def": "not polite; rude"
      },
      {
        "term": "permission",
        "type": "Noun",
        "def": "approval to do something"
      },
      {
        "term": "symptom",
        "type": "Noun",
        "def": "a sign of an illness or condition"
      }
    ]
  },
  {
    "id": "C0003",
    "title": "Hotel Upgrade",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Good afternoon. What can I do for you?",
        "patternIds": [
          "C0003-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "I'd like to check in please. I have a reservation under the name Anthony Roberts.",
        "patternIds": [
          "C0003-P2",
          "C0003-P3"
        ]
      },
      {
        "speaker": "A",
        "text": "All right R.O.B.E.R.T.S... Oh, Mr. Roberts we've been expecting you … and here is your keycard to the presidential suite.",
        "patternIds": [
          "C0003-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "But there must be some mistake; my reservation was for a standard room.",
        "patternIds": [
          "C0003-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "Are you sure? Let me double check .",
        "patternIds": [
          "C0003-P5",
          "C0003-P8"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah…Here, this is my confirmation number."
      },
      {
        "speaker": "A",
        "text": "You're right Mr. Roberts, there seems to be a mixup, unfortunately we're overbooked at the moment .",
        "patternIds": [
          "C0003-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "So …"
      },
      {
        "speaker": "A",
        "text": "Not to worry. We're pleased to offer you a complimentary upgrade.",
        "patternIds": [
          "C0003-P6",
          "C0003-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "Presidential suite baby!"
      }
    ],
    "vocabulary": [
      {
        "term": "check in",
        "type": "Phrasal verb",
        "def": "register when arriving at a hotel or airport"
      },
      {
        "term": "under the name",
        "type": "Phrase",
        "def": "using a particular name for a reservation"
      },
      {
        "term": "reservation",
        "type": "Noun",
        "def": "an arrangement to keep a room, table, or seat for someone"
      },
      {
        "term": "confirmation",
        "type": "Noun",
        "def": "proof that an arrangement or booking is approved"
      },
      {
        "term": "mix-up",
        "type": "Noun",
        "def": "a mistake caused by confusion",
        "dialogueForms": [
          "mixup"
        ]
      },
      {
        "term": "complimentary upgrade",
        "type": "Phrase",
        "def": "a free move to a better room or service"
      },
      {
        "term": "overbooked",
        "type": "Adjective",
        "def": "having accepted more bookings than available places"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0003-P1",
        "text": "What can I do for you?",
        "meaningZh": "我能为您做什么？",
        "usageZh": "服务场景中主动询问需求。",
        "examples": [
          "Hi, what can I do for you?",
          "Good morning, what can I do for you?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "service"
        ]
      },
      {
        "id": "C0003-P2",
        "text": "I'd like to check in",
        "meaningZh": "我想办理入住。",
        "usageZh": "酒店或机场办理手续时使用。",
        "examples": [
          "I'd like to check in, please.",
          "I'd like to check in for my flight."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "hotel",
          "travel"
        ]
      },
      {
        "id": "C0003-P3",
        "text": "under the name",
        "meaningZh": "以……的名字。",
        "usageZh": "说明预订、账户或登记使用的姓名。",
        "examples": [
          "The booking is under the name Lee.",
          "The table is under the name Chen."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "reservation"
        ]
      },
      {
        "id": "C0003-P4",
        "text": "there must be some mistake",
        "meaningZh": "一定是哪里弄错了。",
        "usageZh": "礼貌指出情况不对。",
        "examples": [
          "There must be some mistake with the bill.",
          "There must be some mistake in the schedule."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "problem"
        ]
      },
      {
        "id": "C0003-P5",
        "text": "Let me double check",
        "meaningZh": "让我再确认一下。",
        "usageZh": "需要核对信息时的自然表达。",
        "examples": [
          "Let me double check the price.",
          "Let me double check your reservation."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "confirmation"
        ]
      },
      {
        "id": "C0003-P6",
        "text": "We're pleased to offer",
        "meaningZh": "我们很高兴为您提供……",
        "usageZh": "正式、礼貌地提供服务或优惠。",
        "examples": [
          "We're pleased to offer a discount.",
          "We're pleased to offer free delivery."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "service",
          "offer"
        ]
      },
      {
        "id": "C0003-P7",
        "text": "We've been expecting you",
        "meaningZh": "我们一直在等您。",
        "usageZh": "接待预约客人时礼貌说明已知对方到来。",
        "examples": [
          "We've been expecting you.",
          "The team has been expecting your call."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "service",
          "reception"
        ]
      },
      {
        "id": "C0003-P8",
        "text": "Are you sure?",
        "meaningZh": "你确定吗？",
        "usageZh": "对信息表示怀疑或要求确认。",
        "examples": [
          "Are you sure this is right?",
          "Are you sure about that?"
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "question",
          "confirmation"
        ]
      },
      {
        "id": "C0003-P9",
        "text": "You're right",
        "meaningZh": "你是对的。",
        "usageZh": "确认对方说法正确。",
        "examples": [
          "You're right, I made a mistake.",
          "You're right about the time."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "agreement"
        ]
      },
      {
        "id": "C0003-P10",
        "text": "Not to worry",
        "meaningZh": "不用担心。",
        "usageZh": "安抚对方，表示问题可以处理。",
        "examples": [
          "Not to worry, we can fix it.",
          "Not to worry, I'll handle it."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "reassurance"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "check out",
        "type": "Phrasal verb",
        "def": "pay and leave a hotel"
      },
      {
        "term": "booking",
        "type": "Noun",
        "def": "a reservation"
      },
      {
        "term": "concierge",
        "type": "Noun",
        "def": "a hotel employee who helps guests"
      },
      {
        "term": "deluxe room",
        "type": "Noun phrase",
        "def": "a room better than the standard type"
      }
    ]
  },
  {
    "id": "C0004",
    "title": "I need an assistant!",
    "category": "The Office",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "...like I told you before, we just don't have the resources to hire you an assistant.",
        "patternIds": [
          "C0004-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "I understand that, but the fact is we're understaffed.",
        "patternIds": [
          "C0004-P2",
          "C0004-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "The timing is just not right. The economy is bad, and it's too risky to take on new staff.",
        "patternIds": [
          "C0004-P3",
          "C0004-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, I guess you're right.... here's an idea, what if we hire an intern? She would take some of the weight off my shoulders.",
        "patternIds": [
          "C0004-P5",
          "C0004-P8",
          "C0004-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "She?"
      },
      {
        "speaker": "B",
        "text": "Yeah, you know, a recent graduate. She could give me a hand with some of these projects and we could keep our costs down.",
        "patternIds": [
          "C0004-P6"
        ]
      },
      {
        "speaker": "A",
        "text": "That sounds reasonable... let me see what I can do.",
        "patternIds": [
          "C0004-P10"
        ]
      },
      {
        "speaker": "A",
        "text": "Tony, I'd like to introduce you to your new assistant.",
        "patternIds": [
          "C0004-P11"
        ]
      },
      {
        "speaker": "B",
        "text": "OK, great! Let's meet her!"
      },
      {
        "speaker": "C",
        "text": "Hi, I'm Adam."
      },
      {
        "speaker": "B",
        "text": "Oh... hi... I'm Tony..."
      }
    ],
    "vocabulary": [
      {
        "term": "resources",
        "type": "Plural noun",
        "def": "money, people, or materials available for use"
      },
      {
        "term": "understaffed",
        "type": "Adjective",
        "def": "not having enough employees"
      },
      {
        "term": "the timing is just not right",
        "type": "Phrase",
        "def": "this is not a suitable time"
      },
      {
        "term": "weight off my shoulders",
        "type": "Phrase",
        "def": "a reduction in worry or responsibility"
      },
      {
        "term": "give me a hand",
        "type": "Phrase",
        "def": "help me"
      },
      {
        "term": "that sounds reasonable",
        "type": "Phrase",
        "def": "that idea seems sensible"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0004-P1",
        "text": "like I told you before",
        "meaningZh": "就像我之前告诉你的。",
        "usageZh": "回到之前说过的信息。",
        "examples": [
          "Like I told you before, the deadline is Friday.",
          "Like I told you before, we need more time."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "office"
        ]
      },
      {
        "id": "C0004-P2",
        "text": "the fact is",
        "meaningZh": "事实是……",
        "usageZh": "强调现实情况或关键原因。",
        "examples": [
          "The fact is we need more people.",
          "The fact is this is too expensive."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "argument"
        ]
      },
      {
        "id": "C0004-P3",
        "text": "The timing is just not right",
        "meaningZh": "现在时机不合适。",
        "usageZh": "解释为什么现在不适合做某事。",
        "examples": [
          "The timing is just not right for a move.",
          "The timing is just not right to hire."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "business"
        ]
      },
      {
        "id": "C0004-P4",
        "text": "take on new staff",
        "meaningZh": "招聘新员工。",
        "usageZh": "公司增加人手时使用。",
        "examples": [
          "We cannot take on new staff right now.",
          "The company plans to take on new staff."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "hiring"
        ]
      },
      {
        "id": "C0004-P5",
        "text": "take some of the weight off my shoulders",
        "meaningZh": "帮我减轻一些压力。",
        "usageZh": "描述有人帮忙分担工作或压力。",
        "examples": [
          "This assistant will take some of the weight off my shoulders.",
          "Your help takes the weight off my shoulders."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "support"
        ]
      },
      {
        "id": "C0004-P6",
        "text": "give me a hand",
        "meaningZh": "帮我一把。",
        "usageZh": "口语中请求或描述帮助。",
        "examples": [
          "Can you give me a hand?",
          "She gave me a hand with the project."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "help"
        ]
      },
      {
        "id": "C0004-P7",
        "text": "I understand that",
        "meaningZh": "我理解这一点。",
        "usageZh": "先承认对方观点，再提出自己的看法。",
        "examples": [
          "I understand that, but we need more time.",
          "I understand that this is difficult."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "agreement",
          "work"
        ]
      },
      {
        "id": "C0004-P8",
        "text": "I guess you're right",
        "meaningZh": "我想你是对的。",
        "usageZh": "勉强或经过思考后同意对方。",
        "examples": [
          "I guess you're right.",
          "I guess you're right about the budget."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "agreement"
        ]
      },
      {
        "id": "C0004-P9",
        "text": "what if we",
        "meaningZh": "如果我们……怎么样？",
        "usageZh": "提出一个可能方案。",
        "examples": [
          "What if we start tomorrow?",
          "What if we hire a contractor?"
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "suggestion",
          "planning"
        ]
      },
      {
        "id": "C0004-P10",
        "text": "let me see what I can do",
        "meaningZh": "我看看能做些什么。",
        "usageZh": "表示愿意尝试帮忙但不做绝对承诺。",
        "examples": [
          "Let me see what I can do.",
          "I'll talk to her and see what I can do."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "help",
          "work"
        ]
      },
      {
        "id": "C0004-P11",
        "text": "I'd like to introduce you to",
        "meaningZh": "我想把你介绍给……",
        "usageZh": "正式或半正式地介绍别人认识。",
        "examples": [
          "I'd like to introduce you to my colleague.",
          "I'd like to introduce you to our new designer."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "introduction"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "recruit",
        "type": "Verb",
        "def": "find and hire a new employee"
      },
      {
        "term": "overworked",
        "type": "Adjective",
        "def": "working too much"
      },
      {
        "term": "short-staffed",
        "type": "Adjective",
        "def": "not having enough employees"
      },
      {
        "term": "cut costs",
        "type": "Phrase",
        "def": "reduce spending"
      },
      {
        "term": "overstaffed",
        "type": "Adjective",
        "def": "having more employees than needed"
      }
    ]
  },
  {
    "id": "C0005",
    "title": "Cut In Line",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "I can't believe it took us two hours to get here. The traffic in New York is unbelievable.",
        "patternIds": [
          "C0005-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, but just relax honey, we're here and we're going on vacation. In a few hours we'll be in Hawaii, and you'll be on the golf course.",
        "patternIds": [
          "C0005-P2",
          "C0005-P3"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh no! Look at that line! It must be a mile long! There's no way I'm waiting for another two hours.",
        "patternIds": [
          "C0005-P4",
          "C0005-P6",
          "C0005-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "Honey... don't..."
      },
      {
        "speaker": "C",
        "text": "Hey man, the end of the line is over there.",
        "patternIds": [
          "C0005-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Yeah..."
      },
      {
        "speaker": "C",
        "text": "No seriously, I was here first, and you can't cut in line like this.",
        "patternIds": [
          "C0005-P5",
          "C0005-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "Says who?",
        "patternIds": [
          "C0005-P10"
        ]
      },
      {
        "speaker": "C",
        "text": "I do!"
      },
      {
        "speaker": "A",
        "text": "So sue me!"
      },
      {
        "speaker": "C",
        "text": "Alright...that's it...."
      }
    ],
    "vocabulary": [
      {
        "term": "traffic jam",
        "type": "Noun phrase",
        "def": "a line of vehicles moving very slowly or not at all",
        "dialogueForms": [
          "traffic"
        ]
      },
      {
        "term": "a few hours from now",
        "type": "Phrase",
        "def": "several hours after the present time",
        "dialogueForms": [
          "in a few hours"
        ]
      },
      {
        "term": "jump the queue",
        "type": "Phrase",
        "def": "move ahead of others waiting in line",
        "dialogueForms": [
          "cut in line"
        ]
      }
    ],
    "commonPatterns": [
      {
        "id": "C0005-P1",
        "text": "I can't believe",
        "meaningZh": "我真不敢相信……",
        "usageZh": "表达惊讶、不满或难以置信。",
        "examples": [
          "I can't believe the traffic.",
          "I can't believe it took so long."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "reaction"
        ]
      },
      {
        "id": "C0005-P2",
        "text": "we're going on vacation",
        "meaningZh": "我们要去度假。",
        "usageZh": "描述即将开始的旅行。",
        "examples": [
          "We're going on vacation next week.",
          "They're going on vacation in July."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "travel"
        ]
      },
      {
        "id": "C0005-P3",
        "text": "In a few hours",
        "meaningZh": "几个小时后。",
        "usageZh": "表达短时间后的未来。",
        "examples": [
          "In a few hours we will arrive.",
          "The meeting starts in a few hours."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "time"
        ]
      },
      {
        "id": "C0005-P4",
        "text": "There's no way",
        "meaningZh": "绝不可能/没门。",
        "usageZh": "强调自己不会接受某事。",
        "examples": [
          "There's no way I'm paying that much.",
          "There's no way we can finish today."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "refusal"
        ]
      },
      {
        "id": "C0005-P5",
        "text": "you can't cut in line",
        "meaningZh": "你不能插队。",
        "usageZh": "指出别人违反排队规则。",
        "examples": [
          "You can't cut in line like this.",
          "Please don't cut in line."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "public"
        ]
      },
      {
        "id": "C0005-P6",
        "text": "There's no way I'm",
        "meaningZh": "我绝不可能……",
        "usageZh": "强烈表示自己不会做某事或认为某事不可能。",
        "examples": [
          "There's no way I'm paying that much.",
          "There's no way I'm leaving without you."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "refusal",
          "emphasis"
        ]
      },
      {
        "id": "C0005-P7",
        "text": "It must be",
        "meaningZh": "肯定是……",
        "usageZh": "根据眼前情况做较强推测。",
        "examples": [
          "It must be expensive.",
          "It must be difficult to wait that long."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "guess",
          "emphasis"
        ]
      },
      {
        "id": "C0005-P8",
        "text": "the end of the line is over there",
        "meaningZh": "队尾在那边。",
        "usageZh": "提醒插队的人去队尾排队。",
        "examples": [
          "The end of the line is over there.",
          "Excuse me, the end of the line is back there."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "queue",
          "correction"
        ]
      },
      {
        "id": "C0005-P9",
        "text": "I was here first",
        "meaningZh": "我是先来的。",
        "usageZh": "维护排队顺序或先后顺序。",
        "examples": [
          "I was here first.",
          "Sorry, she was here first."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "queue",
          "order"
        ]
      },
      {
        "id": "C0005-P10",
        "text": "Says who?",
        "meaningZh": "谁说的？",
        "usageZh": "不服气地反问依据，语气较冲。",
        "examples": [
          "Says who?",
          "You have to leave. Says who?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "challenge",
          "casual"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "form a queue",
        "type": "Phrase",
        "def": "make a line of people waiting"
      },
      {
        "term": "stand in line",
        "type": "Phrase",
        "def": "wait in a line"
      },
      {
        "term": "line up",
        "type": "Phrasal verb",
        "def": "form a line"
      }
    ]
  },
  {
    "id": "C0006",
    "title": "Road Trip",
    "category": "The Weekend",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "So, are we all ready to go?",
        "patternIds": [
          "C0006-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Yup, I think so. The car's packed; we have munchies and music, and the map's in the car.",
        "patternIds": [
          "C0006-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "Did you get the camera?",
        "patternIds": [
          "C0006-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Got it! Did you fill up the tank?"
      },
      {
        "speaker": "A",
        "text": "Yup, it's all set.",
        "patternIds": [
          "C0006-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "You're sure we're not forgetting anything?",
        "patternIds": [
          "C0006-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "I'm sure... we've got all our bases covered.",
        "patternIds": [
          "C0006-P5"
        ]
      },
      {
        "speaker": "B",
        "text": "Well … let's get going then! I love road trips!",
        "patternIds": [
          "C0006-P6"
        ]
      },
      {
        "speaker": "B",
        "text": "Um... do you think we can make a pit stop?",
        "patternIds": [
          "C0006-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "But we've only been on the road for ten minutes.",
        "patternIds": [
          "C0006-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "I know, but I forgot to go to the bathroom before we left.",
        "patternIds": [
          "C0006-P10"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "all ready to go",
        "type": "Phrase",
        "def": "fully prepared to leave"
      },
      {
        "term": "packed",
        "type": "Adjective",
        "def": "filled with everything needed"
      },
      {
        "term": "munchies",
        "type": "Plural noun",
        "def": "small snacks"
      },
      {
        "term": "fill up the tank",
        "type": "Phrase",
        "def": "put fuel in a vehicle until the tank is full"
      },
      {
        "term": "all set",
        "type": "Phrase",
        "def": "completely ready"
      },
      {
        "term": "got all the bases covered",
        "type": "Phrase",
        "def": "prepared for every important possibility",
        "dialogueForms": [
          "got all our bases covered"
        ]
      },
      {
        "term": "get going",
        "type": "Phrase",
        "def": "start moving or leave"
      },
      {
        "term": "road trip",
        "type": "Noun phrase",
        "def": "a long journey by car",
        "dialogueForms": [
          "road trips"
        ]
      },
      {
        "term": "pit stop",
        "type": "Noun phrase",
        "def": "a quick stop during a journey"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0006-P1",
        "text": "ready to go",
        "meaningZh": "准备好出发。",
        "usageZh": "确认是否已经可以开始行程或行动。",
        "examples": [
          "Are you ready to go?",
          "We are ready to go."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "travel"
        ]
      },
      {
        "id": "C0006-P2",
        "text": "I think so",
        "meaningZh": "我想是的。",
        "usageZh": "不完全确定但基本同意。",
        "examples": [
          "I think so, but let me check.",
          "Do we need tickets? I think so."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "confirmation"
        ]
      },
      {
        "id": "C0006-P3",
        "text": "Did you get",
        "meaningZh": "你拿/买/准备了吗？",
        "usageZh": "确认对方是否带了某物或完成某事。",
        "examples": [
          "Did you get the tickets?",
          "Did you get my message?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question"
        ]
      },
      {
        "id": "C0006-P4",
        "text": "it's all set",
        "meaningZh": "都准备好了。",
        "usageZh": "说明事情已经安排妥当。",
        "examples": [
          "The room is all set.",
          "Dinner is all set."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "preparation"
        ]
      },
      {
        "id": "C0006-P5",
        "text": "we've got all our bases covered",
        "meaningZh": "我们各方面都考虑到了。",
        "usageZh": "表示准备充分，没有遗漏。",
        "examples": [
          "We've got all our bases covered for the trip.",
          "The team has all its bases covered."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "planning"
        ]
      },
      {
        "id": "C0006-P6",
        "text": "let's get going",
        "meaningZh": "我们出发吧。",
        "usageZh": "催促或提议开始行动。",
        "examples": [
          "Let's get going before traffic gets bad.",
          "Let's get going now."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "travel"
        ]
      },
      {
        "id": "C0006-P7",
        "text": "make a pit stop",
        "meaningZh": "中途停一下。",
        "usageZh": "旅途中临时停车休息、加油或上厕所。",
        "examples": [
          "Can we make a pit stop?",
          "We need to make a quick pit stop."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "travel"
        ]
      },
      {
        "id": "C0006-P8",
        "text": "You're sure we're not forgetting anything?",
        "meaningZh": "你确定我们没忘东西吗？",
        "usageZh": "出发前确认是否遗漏。",
        "examples": [
          "You're sure we're not forgetting anything?",
          "Are you sure we're not missing anything?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "travel",
          "confirmation"
        ]
      },
      {
        "id": "C0006-P9",
        "text": "We've only been",
        "meaningZh": "我们才刚刚……",
        "usageZh": "强调某事发生时间很短。",
        "examples": [
          "We've only been here five minutes.",
          "We've only been driving for ten minutes."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "time",
          "emphasis"
        ]
      },
      {
        "id": "C0006-P10",
        "text": "I forgot to",
        "meaningZh": "我忘了……",
        "usageZh": "说明自己忘记做某事。",
        "examples": [
          "I forgot to call you.",
          "I forgot to bring my wallet."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "mistake",
          "daily"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "trunk",
        "type": "Noun",
        "def": "the luggage storage area of a car"
      },
      {
        "term": "passenger",
        "type": "Noun",
        "def": "a person traveling in a vehicle but not driving"
      },
      {
        "term": "freeway",
        "type": "Noun",
        "def": "a major high-speed road"
      },
      {
        "term": "rental car",
        "type": "Noun phrase",
        "def": "a car hired for temporary use"
      },
      {
        "term": "highway toll",
        "type": "Noun phrase",
        "def": "a fee paid to use a road"
      }
    ]
  },
  {
    "id": "C0007",
    "title": "Virus!",
    "category": "The Office",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Oh great! This stupid computer froze again! That's the third time today! Hey Samuel, can you come take a look at my PC? It's acting up again. It must have a virus or something.",
        "patternIds": [
          "C0007-P1",
          "C0007-P7",
          "C0007-P8"
        ]
      },
      {
        "speaker": "B",
        "text": "Just give me a second; I'll be right up.",
        "patternIds": [
          "C0007-P2"
        ]
      },
      {
        "speaker": "B",
        "text": "I ran a virus scan on your computer, and it turns out that you have a lot of infected files!",
        "patternIds": [
          "C0007-P3"
        ]
      },
      {
        "speaker": "A",
        "text": "But I'm quite careful when I'm browsing the internet, I have no idea how I could have picked up a virus.",
        "patternIds": [
          "C0007-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "Well, you have to make sure that your anti-virus software is updated regularly; yours wasn't up to date, that's probably what was causing your problems.",
        "patternIds": [
          "C0007-P4",
          "C0007-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Ok. Anything else?",
        "patternIds": [
          "C0007-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, try not to kick or hit the computer!",
        "patternIds": [
          "C0007-P6"
        ]
      },
      {
        "speaker": "A",
        "text": "Um yeah … Sorry about that.",
        "patternIds": [
          "C0007-P11"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "freeze",
        "type": "Verb",
        "def": "stop working properly",
        "dialogueForms": [
          "froze"
        ]
      },
      {
        "term": "take a look",
        "type": "Phrase",
        "def": "look at or examine something"
      },
      {
        "term": "act up",
        "type": "Phrasal verb",
        "def": "behave or work badly",
        "dialogueForms": [
          "acting up"
        ]
      },
      {
        "term": "be right up",
        "type": "Phrase",
        "def": "come upstairs very soon",
        "dialogueForms": [
          "I'll be right up"
        ]
      },
      {
        "term": "pick up",
        "type": "Phrasal verb",
        "def": "get or acquire",
        "dialogueForms": [
          "picked up"
        ]
      },
      {
        "term": "browse",
        "type": "Verb",
        "def": "look through information casually",
        "dialogueForms": [
          "browsing"
        ]
      },
      {
        "term": "up to date",
        "type": "Phrase",
        "def": "containing the latest information"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0007-P1",
        "text": "can you come take a look",
        "meaningZh": "你能过来看一下吗？",
        "usageZh": "请别人帮忙检查问题。",
        "examples": [
          "Can you come take a look at this?",
          "Can you come take a look at my laptop?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "help",
          "tech"
        ]
      },
      {
        "id": "C0007-P2",
        "text": "give me a second",
        "meaningZh": "给我一秒/等我一下。",
        "usageZh": "请求对方稍等。",
        "examples": [
          "Give me a second to check.",
          "Just give me a second."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "request"
        ]
      },
      {
        "id": "C0007-P3",
        "text": "it turns out that",
        "meaningZh": "结果发现……",
        "usageZh": "说明检查后得到的结果。",
        "examples": [
          "It turns out that the file is missing.",
          "It turns out that we were wrong."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "result"
        ]
      },
      {
        "id": "C0007-P4",
        "text": "make sure",
        "meaningZh": "确保。",
        "usageZh": "提醒对方确认某事完成。",
        "examples": [
          "Make sure you save the file.",
          "Make sure your software is updated."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "instruction"
        ]
      },
      {
        "id": "C0007-P5",
        "text": "up to date",
        "meaningZh": "最新的/已更新。",
        "usageZh": "描述软件、信息或资料是最新状态。",
        "examples": [
          "Keep your browser up to date.",
          "The report is up to date."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "tech"
        ]
      },
      {
        "id": "C0007-P6",
        "text": "try not to",
        "meaningZh": "尽量不要……",
        "usageZh": "温和提醒对方避免某个行为。",
        "examples": [
          "Try not to be late.",
          "Try not to open unknown files."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "advice"
        ]
      },
      {
        "id": "C0007-P7",
        "text": "That's the third time today",
        "meaningZh": "今天这已经是第三次了。",
        "usageZh": "强调问题重复发生。",
        "examples": [
          "That's the third time today.",
          "This is the second time this week."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "complaint",
          "frequency"
        ]
      },
      {
        "id": "C0007-P8",
        "text": "It must have",
        "meaningZh": "它肯定已经……",
        "usageZh": "对过去原因做较强推测。",
        "examples": [
          "It must have crashed.",
          "She must have left early."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "guess",
          "past"
        ]
      },
      {
        "id": "C0007-P9",
        "text": "I have no idea how",
        "meaningZh": "我完全不知道怎么……",
        "usageZh": "表达不知道某事如何发生。",
        "examples": [
          "I have no idea how this happened.",
          "I have no idea how to fix it."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "confusion"
        ]
      },
      {
        "id": "C0007-P10",
        "text": "Anything else?",
        "meaningZh": "还有别的吗？",
        "usageZh": "询问是否还有其他问题或需求。",
        "examples": [
          "Anything else?",
          "Do you need anything else?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "question",
          "service"
        ]
      },
      {
        "id": "C0007-P11",
        "text": "Sorry about that",
        "meaningZh": "不好意思/抱歉。",
        "usageZh": "为刚发生的事情简短道歉。",
        "examples": [
          "Sorry about that.",
          "Sorry about the delay."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "apology"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "monitor",
        "type": "Noun",
        "def": "a computer screen"
      },
      {
        "term": "computer tech",
        "type": "Noun phrase",
        "def": "a person who repairs and supports computers"
      },
      {
        "term": "corrupt file",
        "type": "Noun phrase",
        "def": "a damaged computer file that cannot work correctly"
      },
      {
        "term": "surf the net",
        "type": "Phrase",
        "def": "browse websites on the internet"
      },
      {
        "term": "web browser",
        "type": "Noun phrase",
        "def": "a program used to access websites"
      }
    ]
  },
  {
    "id": "C0008",
    "title": "What's your name again?",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Nick! How's it going?",
        "patternIds": [
          "C0008-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Oh, hey..."
      },
      {
        "speaker": "A",
        "text": "What are you doing in this neighbourhood? Do you live around here?",
        "patternIds": [
          "C0008-P8",
          "C0008-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "Actually, my office is right around the corner.",
        "patternIds": [
          "C0008-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "It was great to meet you last week at the conference. I really enjoyed our conversation about foreign investment.",
        "patternIds": [
          "C0008-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, yeah, it was really interesting. You know, I'm in a bit of a hurry, but here's my card. We should definitely meet up again and continue our discussion.",
        "patternIds": [
          "C0008-P4",
          "C0008-P5",
          "C0008-P10"
        ]
      },
      {
        "speaker": "A",
        "text": "Sure, you still have my contact details, right ?"
      },
      {
        "speaker": "B",
        "text": "You know what, this is really embarrassing, but your name has just slipped my mind. Can you remind me?",
        "patternIds": [
          "C0008-P6",
          "C0008-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "Sure, my name is Ana Ferris. Don't worry about it; it happens to me all the time. I'm terrible with names too.",
        "patternIds": [
          "C0008-P11",
          "C0008-P12"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "how's it going",
        "type": "Phrase",
        "def": "how are you?"
      },
      {
        "term": "around here",
        "type": "Phrase",
        "def": "near this place"
      },
      {
        "term": "around the corner",
        "type": "Phrase",
        "def": "very close, often on the next street"
      },
      {
        "term": "in a bit of a hurry",
        "type": "Phrase",
        "def": "moving quickly because there is little time"
      },
      {
        "term": "contact details",
        "type": "Noun phrase",
        "def": "information used to contact someone"
      },
      {
        "term": "slip my mind",
        "type": "Phrase",
        "def": "be forgotten",
        "dialogueForms": [
          "slipped my mind"
        ]
      },
      {
        "term": "terrible with",
        "type": "Phrase",
        "def": "very bad at handling or remembering something"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0008-P1",
        "text": "How's it going?",
        "meaningZh": "最近怎么样？",
        "usageZh": "熟人见面时自然问候。",
        "examples": [
          "Hey, how's it going?",
          "Hi Mark, how's it going?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "greeting"
        ]
      },
      {
        "id": "C0008-P2",
        "text": "right around the corner",
        "meaningZh": "就在附近/拐角处。",
        "usageZh": "说明地点很近。",
        "examples": [
          "The cafe is right around the corner.",
          "My office is right around the corner."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "location"
        ]
      },
      {
        "id": "C0008-P3",
        "text": "It was great to meet you",
        "meaningZh": "很高兴认识你。",
        "usageZh": "回顾上次见面并表达礼貌。",
        "examples": [
          "It was great to meet you yesterday.",
          "It was great to meet your team."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "social"
        ]
      },
      {
        "id": "C0008-P4",
        "text": "I'm in a bit of a hurry",
        "meaningZh": "我有点赶时间。",
        "usageZh": "礼貌说明自己需要离开或加快速度。",
        "examples": [
          "I'm in a bit of a hurry, sorry.",
          "We're in a bit of a hurry today."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "social"
        ]
      },
      {
        "id": "C0008-P5",
        "text": "meet up again",
        "meaningZh": "再见面/再约。",
        "usageZh": "提议之后再碰面。",
        "examples": [
          "We should meet up again soon.",
          "Can we meet up again next week?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "social"
        ]
      },
      {
        "id": "C0008-P6",
        "text": "slipped my mind",
        "meaningZh": "我忘了/一时想不起来。",
        "usageZh": "委婉承认忘记某事。",
        "examples": [
          "Your name slipped my mind.",
          "The meeting completely slipped my mind."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "memory"
        ]
      },
      {
        "id": "C0008-P7",
        "text": "Can you remind me?",
        "meaningZh": "你能提醒我一下吗？",
        "usageZh": "请别人帮你回忆信息。",
        "examples": [
          "Can you remind me of your email?",
          "Can you remind me what time it starts?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "request"
        ]
      },
      {
        "id": "C0008-P8",
        "text": "What are you doing in",
        "meaningZh": "你在……做什么？",
        "usageZh": "询问对方为什么在某个地方。",
        "examples": [
          "What are you doing in this area?",
          "What are you doing in my office?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question",
          "place"
        ]
      },
      {
        "id": "C0008-P9",
        "text": "Do you live around here?",
        "meaningZh": "你住这附近吗？",
        "usageZh": "询问对方是否住在附近。",
        "examples": [
          "Do you live around here?",
          "Do you work around here?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question",
          "place"
        ]
      },
      {
        "id": "C0008-P10",
        "text": "We should definitely",
        "meaningZh": "我们一定应该……",
        "usageZh": "较强地建议未来做某事。",
        "examples": [
          "We should definitely meet again.",
          "We should definitely try that restaurant."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "suggestion",
          "future"
        ]
      },
      {
        "id": "C0008-P11",
        "text": "Don't worry about it",
        "meaningZh": "别担心/没关系。",
        "usageZh": "安慰对方不用在意。",
        "examples": [
          "Don't worry about it.",
          "Don't worry about the mistake."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "reassurance"
        ]
      },
      {
        "id": "C0008-P12",
        "text": "all the time",
        "meaningZh": "一直/经常。",
        "usageZh": "说明某事频繁发生。",
        "examples": [
          "It happens all the time.",
          "I come here all the time."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "frequency"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "around there",
        "type": "Phrase",
        "def": "near that place"
      },
      {
        "term": "recognize",
        "type": "Verb",
        "def": "know someone or something because you have seen them before"
      },
      {
        "term": "acquaintance",
        "type": "Noun",
        "def": "someone you know but not closely"
      },
      {
        "term": "in a rush",
        "type": "Phrase",
        "def": "in a hurry"
      },
      {
        "term": "forgetful",
        "type": "Adjective",
        "def": "often forgetting things"
      }
    ]
  },
  {
    "id": "C0009",
    "title": "Silence please!",
    "category": "The Weekend",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Those people in front of us are making so much noise. It's so inconsiderate!",
        "patternIds": [
          "C0009-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Don't worry about it; it's not such a big deal.",
        "patternIds": [
          "C0009-P2",
          "C0009-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh... I can't hear a thing! Excuse me, can you keep it down?",
        "patternIds": [
          "C0009-P3",
          "C0009-P4"
        ]
      },
      {
        "speaker": "C",
        "text": "Sure, sorry 'bout that!",
        "patternIds": [
          "C0009-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "Someone's phone is ringing!"
      },
      {
        "speaker": "B",
        "text": "Honey, I think it's your phone. Did you forget to switch it off?",
        "patternIds": [
          "C0009-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh, no! You're right. That's so embarrassing!",
        "patternIds": [
          "C0009-P10"
        ]
      },
      {
        "speaker": "C",
        "text": "Do you mind keeping it down? I'm trying to watch a movie here!",
        "patternIds": [
          "C0009-P6",
          "C0009-P7"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "inconsiderate",
        "type": "Adjective",
        "def": "not thinking about other people's feelings"
      },
      {
        "term": "not such a big deal",
        "type": "Phrase",
        "def": "not a serious problem"
      },
      {
        "term": "can't hear a thing",
        "type": "Phrase",
        "def": "cannot hear anything"
      },
      {
        "term": "keep it down",
        "type": "Phrase",
        "def": "be quieter"
      },
      {
        "term": "switch off",
        "type": "Phrasal verb",
        "def": "turn off",
        "dialogueForms": [
          "switch it off"
        ]
      },
      {
        "term": "do you mind",
        "type": "Phrase",
        "def": "used to make a polite request"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0009-P1",
        "text": "making so much noise",
        "meaningZh": "制造这么多噪音。",
        "usageZh": "描述别人太吵。",
        "examples": [
          "They are making so much noise.",
          "Please stop making so much noise."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "noise"
        ]
      },
      {
        "id": "C0009-P2",
        "text": "not such a big deal",
        "meaningZh": "没那么严重。",
        "usageZh": "安慰别人别太在意。",
        "examples": [
          "It's not such a big deal.",
          "Don't worry, it's not such a big deal."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "comfort"
        ]
      },
      {
        "id": "C0009-P3",
        "text": "can't hear a thing",
        "meaningZh": "什么都听不见。",
        "usageZh": "强调声音太小或环境太吵。",
        "examples": [
          "I can't hear a thing in here.",
          "She can't hear a thing."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "noise"
        ]
      },
      {
        "id": "C0009-P4",
        "text": "can you keep it down?",
        "meaningZh": "你能小声一点吗？",
        "usageZh": "礼貌要求别人降低音量。",
        "examples": [
          "Can you keep it down, please?",
          "Could you keep it down?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "request",
          "noise"
        ]
      },
      {
        "id": "C0009-P5",
        "text": "Did you forget to switch it off?",
        "meaningZh": "你是不是忘了关掉它？",
        "usageZh": "提醒对方可能忘记关闭设备。",
        "examples": [
          "Did you forget to switch off the lights?",
          "Did you forget to switch your phone off?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "reminder"
        ]
      },
      {
        "id": "C0009-P6",
        "text": "Do you mind keeping it down?",
        "meaningZh": "你介意小声一点吗？",
        "usageZh": "更委婉但明确地要求安静。",
        "examples": [
          "Do you mind keeping it down for a minute?",
          "Do you mind closing the door?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "request"
        ]
      },
      {
        "id": "C0009-P7",
        "text": "I'm trying to",
        "meaningZh": "我正在努力/试着……",
        "usageZh": "说明当前正在专心做某事。",
        "examples": [
          "I'm trying to study.",
          "I'm trying to watch a movie."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "action"
        ]
      },
      {
        "id": "C0009-P8",
        "text": "Don't worry about it",
        "meaningZh": "别担心/不用管它。",
        "usageZh": "安慰对方不用太在意。",
        "examples": [
          "Don't worry about it.",
          "Don't worry about the noise."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "reassurance"
        ]
      },
      {
        "id": "C0009-P9",
        "text": "sorry 'bout that",
        "meaningZh": "不好意思。",
        "usageZh": "口语中为打扰别人简短道歉。",
        "examples": [
          "Sorry 'bout that.",
          "Sorry about that, I'll be quieter."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "apology",
          "casual"
        ]
      },
      {
        "id": "C0009-P10",
        "text": "That's so embarrassing",
        "meaningZh": "太尴尬了。",
        "usageZh": "表达自己觉得尴尬。",
        "examples": [
          "That's so embarrassing.",
          "It was so embarrassing."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "feeling"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "noisy",
        "type": "Adjective",
        "def": "making a lot of sound"
      },
      {
        "term": "rude",
        "type": "Adjective",
        "def": "impolite"
      },
      {
        "term": "disturb",
        "type": "Verb",
        "def": "interrupt, bother, or upset"
      },
      {
        "term": "interrupt",
        "type": "Verb",
        "def": "stop someone while they are speaking or doing something"
      },
      {
        "term": "whisper",
        "type": "Verb",
        "def": "speak very quietly"
      }
    ]
  },
  {
    "id": "C0010",
    "title": "Driving Sales",
    "category": "The Office",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "All right, people. We're holding this meeting today because we've got to do something about our sales, and we need to do it NOW! I want concrete solutions. How do you intend to drive sales... Roger?",
        "patternIds": [
          "C0010-P1",
          "C0010-P2",
          "C0010-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Well, in fact, we're the most expensive in the market, so maybe we need to lower our prices to match the competitors?",
        "patternIds": [
          "C0010-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "Lower our prices? Not very creative. It'll never fly with Swan. What kind of thinking is that? Geez. Anybody else have a better plan? Natalie?",
        "patternIds": [
          "C0010-P5",
          "C0010-P8",
          "C0010-P9"
        ]
      },
      {
        "speaker": "C",
        "text": "Um, perhaps, um, a sales promotion. Maybe a two-for-one offer, or something like that!",
        "patternIds": [
          "C0010-P10"
        ]
      },
      {
        "speaker": "A",
        "text": "What? That's the same thing. Bad idea. Really bad idea. Dammit people come on! Think! The CEO will be here any minute."
      },
      {
        "speaker": "D",
        "text": "Do we have any ideas yet?"
      },
      {
        "speaker": "C",
        "text": "Yes Mr. Swan, we were kind of considering a two-for-one offer to get more competitive.",
        "patternIds": [
          "C0010-P6"
        ]
      },
      {
        "speaker": "D",
        "text": "A two-for-one promotion? Hmm. I kind of like the sound of that. It sounds like something we should consider.",
        "patternIds": [
          "C0010-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "Yeah, exactly. Just what I was thinking! In fact, that's a brilliant idea! I'm glad we thought of that. Very creative.",
        "patternIds": [
          "C0010-P11"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "concrete solutions",
        "type": "Phrase",
        "def": "specific and practical answers to a problem"
      },
      {
        "term": "drive sales",
        "type": "Phrase",
        "def": "increase sales"
      },
      {
        "term": "in the market",
        "type": "Phrase",
        "def": "in the relevant industry or business area"
      },
      {
        "term": "match the competitors",
        "type": "Phrase",
        "def": "be as good as competing companies",
        "dialogueForms": [
          "to match the competitors"
        ]
      },
      {
        "term": "will never fly",
        "type": "Phrase",
        "def": "will not work or be approved",
        "dialogueForms": [
          "It'll never fly"
        ]
      },
      {
        "term": "promotion",
        "type": "Noun",
        "def": "an activity designed to increase awareness or sales"
      },
      {
        "term": "be here any minute",
        "type": "Phrase",
        "def": "arrive very soon"
      },
      {
        "term": "consider",
        "type": "Verb",
        "def": "think carefully about something",
        "dialogueForms": [
          "considering"
        ]
      },
      {
        "term": "brilliant",
        "type": "Adjective",
        "def": "excellent or very clever"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0010-P1",
        "text": "we've got to do something",
        "meaningZh": "我们必须采取行动。",
        "usageZh": "强调必须解决问题。",
        "examples": [
          "We've got to do something about costs.",
          "We've got to do something now."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "business"
        ]
      },
      {
        "id": "C0010-P2",
        "text": "concrete solutions",
        "meaningZh": "具体解决方案。",
        "usageZh": "要求可执行的方案，而不是泛泛而谈。",
        "examples": [
          "We need concrete solutions.",
          "Please give me concrete solutions."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "business"
        ]
      },
      {
        "id": "C0010-P3",
        "text": "How do you intend to",
        "meaningZh": "你打算怎样……？",
        "usageZh": "询问对方的计划或方法。",
        "examples": [
          "How do you intend to improve sales?",
          "How do you intend to finish this?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "question"
        ]
      },
      {
        "id": "C0010-P4",
        "text": "in fact",
        "meaningZh": "事实上。",
        "usageZh": "补充或强调真实情况。",
        "examples": [
          "In fact, we are ahead of schedule.",
          "In fact, this is cheaper."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "opinion"
        ]
      },
      {
        "id": "C0010-P5",
        "text": "It'll never fly",
        "meaningZh": "这行不通/不会被接受。",
        "usageZh": "评价某个想法不可能成功或被批准。",
        "examples": [
          "That idea will never fly.",
          "This plan will never fly with management."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "business"
        ]
      },
      {
        "id": "C0010-P6",
        "text": "kind of considering",
        "meaningZh": "有点在考虑……",
        "usageZh": "委婉表达正在考虑某个想法。",
        "examples": [
          "We're kind of considering a discount.",
          "I'm kind of considering a new job."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "business"
        ]
      },
      {
        "id": "C0010-P7",
        "text": "I kind of like the sound of that",
        "meaningZh": "我觉得这个听起来不错。",
        "usageZh": "谨慎地表达认可。",
        "examples": [
          "I kind of like the sound of that plan.",
          "I kind of like the sound of this offer."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "response"
        ]
      },
      {
        "id": "C0010-P8",
        "text": "What kind of thinking is that?",
        "meaningZh": "这是什么想法？",
        "usageZh": "批评某个想法不合理。",
        "examples": [
          "What kind of thinking is that?",
          "What kind of answer is that?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "criticism",
          "work"
        ]
      },
      {
        "id": "C0010-P9",
        "text": "Anybody else have a better plan?",
        "meaningZh": "还有谁有更好的方案吗？",
        "usageZh": "征求其他方案或意见。",
        "examples": [
          "Anybody else have a better plan?",
          "Does anybody else have an idea?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "meeting",
          "question"
        ]
      },
      {
        "id": "C0010-P10",
        "text": "something like that",
        "meaningZh": "类似那样的东西。",
        "usageZh": "给出模糊例子。",
        "examples": [
          "Maybe a discount or something like that.",
          "We could meet for coffee or something like that."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "example",
          "casual"
        ]
      },
      {
        "id": "C0010-P11",
        "text": "Just what I was thinking",
        "meaningZh": "正是我想到的。",
        "usageZh": "表示对方说出了自己的想法。",
        "examples": [
          "Just what I was thinking.",
          "That's just what I was going to say."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "agreement"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "competitive",
        "type": "Adjective",
        "def": "as good as or better than similar alternatives"
      },
      {
        "term": "win sales",
        "type": "Phrase",
        "def": "successfully gain customer purchases"
      },
      {
        "term": "sales strategy",
        "type": "Noun phrase",
        "def": "a plan for a company's sales activities"
      },
      {
        "term": "sales cycle",
        "type": "Noun phrase",
        "def": "the process a customer follows before buying"
      },
      {
        "term": "outsell",
        "type": "Verb",
        "def": "sell more than another company or product"
      },
      {
        "term": "customer loyalty",
        "type": "Noun phrase",
        "def": "customers repeatedly choosing the same brand"
      }
    ]
  },
  {
    "id": "C0011",
    "title": "New Guy in Town",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Oh, I don't know if you heard, but someone moved into that old house down the road.",
        "patternIds": [
          "C0011-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, I know. I met the owner of the house yesterday as he was moving in. His name is Armand.",
        "patternIds": [
          "C0011-P7"
        ]
      },
      {
        "speaker": "A",
        "text": "Really? What's he like? You have to fill me in.",
        "patternIds": [
          "C0011-P2",
          "C0011-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Actually, he's a bit strange. I don't know... I've got a bad feeling about him.",
        "patternIds": [
          "C0011-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "Really? Why?"
      },
      {
        "speaker": "B",
        "text": "Well, yesterday I brought over a housewarming gift, but Armand started acting really weird, and then he practically kicked me out! I tried to, sort of, peek into his house, but everything was so dark inside that I couldn't really get a good look.",
        "patternIds": [
          "C0011-P8",
          "C0011-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "Well, you'll never guess what I saw this morning. A delivery truck pulled into his driveway, and it dropped off a long, rectangular box. It almost looked like a coffin!",
        "patternIds": [
          "C0011-P5",
          "C0011-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "You see! Why would he..."
      },
      {
        "speaker": "C",
        "text": "Hello ladies..."
      },
      {
        "speaker": "B",
        "text": "Ah, Armand! You scared the heck out of me! This is my friend Doris."
      },
      {
        "speaker": "C",
        "text": "A pleasure to meet you... If you are not doing anything tonight, I would like to have you both for dinner. I mean... I would like to have you both over for dinner.",
        "patternIds": [
          "C0011-P6",
          "C0011-P11",
          "C0011-P12"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "I don't know if you heard",
        "type": "Phrase",
        "def": "used to introduce a piece of information or news"
      },
      {
        "term": "fill me in",
        "type": "Phrasal verb",
        "def": "tell me the details about something"
      },
      {
        "term": "a bad feeling",
        "type": "Phrase",
        "def": "a sense that something bad may happen"
      },
      {
        "term": "weird",
        "type": "Adjective",
        "def": "strange or unusual"
      },
      {
        "term": "kick out",
        "type": "Phrasal verb",
        "def": "force someone to leave a place",
        "dialogueForms": [
          "kicked me out"
        ]
      },
      {
        "term": "you'll never guess",
        "type": "Phrase",
        "def": "used to introduce surprising news"
      },
      {
        "term": "scare the heck out of me",
        "type": "Phrase",
        "def": "frighten me very badly",
        "dialogueForms": [
          "scared the heck out of me"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "bizarre",
        "type": "Adjective",
        "def": "very strange or unusual"
      },
      {
        "term": "creepy",
        "type": "Adjective",
        "def": "strange or frightening in a way that makes people nervous"
      },
      {
        "term": "vampire",
        "type": "Noun",
        "def": "a mythical dead person who drinks the blood of living people"
      },
      {
        "term": "have you heard",
        "type": "Phrase",
        "def": "used to introduce gossip or news"
      },
      {
        "term": "guess what",
        "type": "Phrase",
        "def": "used to introduce interesting or surprising information"
      },
      {
        "term": "creep me out",
        "type": "Phrasal verb",
        "def": "make me feel uncomfortable or frightened"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0011-P1",
        "text": "I don't know if you heard",
        "meaningZh": "不知道你有没有听说。",
        "usageZh": "用于自然地引出一条新消息、传闻或对方可能不知道的信息。",
        "examples": [
          "I don't know if you heard, but Mia got promoted.",
          "I don't know if you heard, but the meeting was canceled."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "news",
          "conversation opener"
        ]
      },
      {
        "id": "C0011-P2",
        "text": "What's he like?",
        "meaningZh": "他是个怎样的人？",
        "usageZh": "询问一个人的性格、特点或给人的整体印象，不是在问外貌。",
        "examples": [
          "What's your new manager like?",
          "What's her brother like?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question",
          "people"
        ]
      },
      {
        "id": "C0011-P3",
        "text": "You have to fill me in",
        "meaningZh": "你得把详细情况告诉我。",
        "usageZh": "当自己不了解某件事时，请对方补充背景或最新进展。",
        "examples": [
          "You have to fill me in on what happened.",
          "Fill me in after the meeting."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "information",
          "request"
        ]
      },
      {
        "id": "C0011-P4",
        "text": "I've got a bad feeling about him",
        "meaningZh": "我对他有种不好的预感。",
        "usageZh": "表示直觉上觉得某个人、决定或情况可能会带来问题。",
        "examples": [
          "I've got a bad feeling about this deal.",
          "I've got a bad feeling about tonight."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "feeling",
          "concern"
        ]
      },
      {
        "id": "C0011-P5",
        "text": "you'll never guess what I saw",
        "meaningZh": "你绝对猜不到我看见了什么。",
        "usageZh": "用于引出令人意外、奇怪或有趣的信息，吸引对方注意。",
        "examples": [
          "You'll never guess who I met.",
          "You'll never guess what happened at work."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "surprise",
          "storytelling"
        ]
      },
      {
        "id": "C0011-P6",
        "text": "I would like to have you both over for dinner",
        "meaningZh": "我想邀请你们两位来家里吃晚饭。",
        "usageZh": "礼貌邀请别人来自己家中吃饭或参加聚会；have someone over 表示邀请某人到家里来。",
        "examples": [
          "We'd like to have you over for lunch.",
          "I'd like to have your family over this weekend."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "invitation",
          "polite"
        ]
      },
      {
        "id": "C0011-P7",
        "text": "as he was moving in",
        "meaningZh": "在他搬进来的时候。",
        "usageZh": "描述某事发生时另一个动作正在进行。",
        "examples": [
          "I called her as she was leaving.",
          "I met him as he was moving in."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "time",
          "background"
        ]
      },
      {
        "id": "C0011-P8",
        "text": "I tried to",
        "meaningZh": "我试着……",
        "usageZh": "说明自己尝试做某事。",
        "examples": [
          "I tried to call you.",
          "I tried to explain the problem."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "attempt"
        ]
      },
      {
        "id": "C0011-P9",
        "text": "I couldn't really get a good look",
        "meaningZh": "我没能真正看清楚。",
        "usageZh": "表示没能仔细看清某物。",
        "examples": [
          "I couldn't really get a good look.",
          "I couldn't get a good look at the license plate."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "perception"
        ]
      },
      {
        "id": "C0011-P10",
        "text": "It almost looked like",
        "meaningZh": "它看起来几乎像……",
        "usageZh": "描述某物外观接近另一物。",
        "examples": [
          "It almost looked like a mistake.",
          "The box almost looked like a coffin."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "description"
        ]
      },
      {
        "id": "C0011-P11",
        "text": "A pleasure to meet you",
        "meaningZh": "很高兴见到你。",
        "usageZh": "礼貌地表示初次见面很高兴。",
        "examples": [
          "A pleasure to meet you.",
          "It's a pleasure to finally meet you."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "greeting",
          "polite"
        ]
      },
      {
        "id": "C0011-P12",
        "text": "If you are not doing anything tonight",
        "meaningZh": "如果你今晚没安排。",
        "usageZh": "邀请别人前先礼貌确认对方是否有空。",
        "examples": [
          "If you are not doing anything tonight, join us.",
          "If you are free this weekend, come over."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "invitation"
        ]
      }
    ]
  },
  {
    "id": "C0012",
    "title": "Cleaning the House",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Honey, the house is such a mess! I need you to help me tidy up a bit. My boss and her husband are coming over for dinner and the house needs to be spotless!",
        "patternIds": [
          "C0012-P1",
          "C0012-P2",
          "C0012-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "I'm in the middle of something right now. I'll be there in a second.",
        "patternIds": [
          "C0012-P4",
          "C0012-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "This can't wait! I need your help now!",
        "patternIds": [
          "C0012-P6"
        ]
      },
      {
        "speaker": "B",
        "text": "Alright, alright. I'm coming."
      },
      {
        "speaker": "A",
        "text": "Ok, here's a list of chores we need to get done. I'll do the dishes and get all the groceries for tonight. You can sweep and mop the floors. Oh, and the furniture needs to be dusted.",
        "patternIds": [
          "C0012-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "You know what, I have to pick something up at the mall, so why don't you clean the floors and I'll go to the supermarket and get all the groceries.",
        "patternIds": [
          "C0012-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Sure that's fine. Here is the list of all the things you need to get. Don't forget anything! And can you pick up a bottle of wine on your way home?",
        "patternIds": [
          "C0012-P9",
          "C0012-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "Hey, honey I'm back. Wow, the house looks really good!"
      },
      {
        "speaker": "A",
        "text": "Great! Can you set the table?"
      },
      {
        "speaker": "B",
        "text": "Just a sec, I'm just gonna vacuum this rug real fast.",
        "patternIds": [
          "C0012-P11",
          "C0012-P12"
        ]
      },
      {
        "speaker": "A",
        "text": "Wait! Don't turn it on..."
      }
    ],
    "vocabulary": [
      {
        "term": "such a mess",
        "type": "Phrase",
        "def": "very dirty, untidy, or disorganized"
      },
      {
        "term": "tidy up",
        "type": "Phrasal verb",
        "def": "put things in their proper places and make an area neat"
      },
      {
        "term": "spotless",
        "type": "Adjective",
        "def": "perfectly clean"
      },
      {
        "term": "in the middle of something",
        "type": "Phrase",
        "def": "busy doing something at the moment"
      },
      {
        "term": "chores",
        "type": "Plural noun",
        "def": "routine tasks, especially jobs around the house"
      },
      {
        "term": "groceries",
        "type": "Plural noun",
        "def": "food and household supplies bought at a store"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "spring cleaning",
        "type": "Phrase",
        "def": "a careful and thorough cleaning of a home, traditionally done in spring"
      },
      {
        "term": "immaculate",
        "type": "Adjective",
        "def": "perfectly clean and neat"
      },
      {
        "term": "do the laundry",
        "type": "Phrase",
        "def": "wash and dry dirty clothes"
      },
      {
        "term": "dish detergent",
        "type": "Noun",
        "def": "soap used to wash dishes and kitchen utensils"
      },
      {
        "term": "trash",
        "type": "Uncountable noun",
        "def": "waste material or garbage, especially in American English"
      },
      {
        "term": "rubbish",
        "type": "Uncountable noun",
        "def": "waste material or garbage, especially in British English"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0012-P1",
        "text": "such a mess",
        "meaningZh": "真是一团糟。",
        "usageZh": "形容房间、安排、情况等非常乱或混乱。",
        "examples": [
          "My desk is such a mess.",
          "The schedule is such a mess today."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "description",
          "daily"
        ]
      },
      {
        "id": "C0012-P2",
        "text": "I need you to help me",
        "meaningZh": "我需要你帮我。",
        "usageZh": "直接但常见地请求对方帮助。",
        "examples": [
          "I need you to help me move this table.",
          "I need you to help me finish the report."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "request",
          "help"
        ]
      },
      {
        "id": "C0012-P3",
        "text": "coming over for dinner",
        "meaningZh": "过来吃晚饭。",
        "usageZh": "说明某人要来家里吃饭或做客。",
        "examples": [
          "My parents are coming over for dinner.",
          "Are they coming over for dinner tonight?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "visit",
          "dinner"
        ]
      },
      {
        "id": "C0012-P4",
        "text": "I'm in the middle of something",
        "meaningZh": "我正忙着做某事。",
        "usageZh": "表示自己当前正忙，暂时无法处理别的事情。",
        "examples": [
          "I'm in the middle of a meeting.",
          "I'm in the middle of cooking dinner."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "busy",
          "delay"
        ]
      },
      {
        "id": "C0012-P5",
        "text": "I'll be there in a second",
        "meaningZh": "我马上就来。",
        "usageZh": "告诉对方自己很快就到。",
        "examples": [
          "I'll be there in a minute.",
          "I'll be there as soon as I can."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "time",
          "response"
        ]
      },
      {
        "id": "C0012-P6",
        "text": "This can't wait",
        "meaningZh": "这事不能等。",
        "usageZh": "强调事情紧急，需要立即处理。",
        "examples": [
          "The repair can't wait.",
          "This decision can't wait until tomorrow."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "urgency"
        ]
      },
      {
        "id": "C0012-P7",
        "text": "here's a list of",
        "meaningZh": "这是……的清单。",
        "usageZh": "把一组事项交给别人时使用。",
        "examples": [
          "Here's a list of things to buy.",
          "Here's a list of people to call."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "instruction",
          "list"
        ]
      },
      {
        "id": "C0012-P8",
        "text": "Why don't you",
        "meaningZh": "你为什么不……？/不如你……",
        "usageZh": "自然地向对方提出建议。",
        "examples": [
          "Why don't you take a break?",
          "Why don't you call her first?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "suggestion"
        ]
      },
      {
        "id": "C0012-P9",
        "text": "Don't forget anything",
        "meaningZh": "别忘了任何东西。",
        "usageZh": "提醒别人完整带齐、买齐或做完。",
        "examples": [
          "Don't forget anything on the list.",
          "Check your bag and don't forget anything."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "reminder"
        ]
      },
      {
        "id": "C0012-P10",
        "text": "on your way home",
        "meaningZh": "在你回家的路上。",
        "usageZh": "让对方在回家途中顺便做某事。",
        "examples": [
          "Can you buy milk on your way home?",
          "Call me on your way home."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "errand",
          "time"
        ]
      },
      {
        "id": "C0012-P11",
        "text": "Just a sec",
        "meaningZh": "等一下。",
        "usageZh": "口语中让对方稍等片刻。",
        "examples": [
          "Just a sec, I'm almost ready.",
          "Just a sec, let me check."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "casual",
          "delay"
        ]
      },
      {
        "id": "C0012-P12",
        "text": "I'm just gonna",
        "meaningZh": "我就打算……/我只是要……",
        "usageZh": "口语中轻描淡写地说明自己马上要做的事。",
        "examples": [
          "I'm just gonna grab a coffee.",
          "I'm just gonna make a quick call."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "casual",
          "intention"
        ]
      }
    ]
  },
  {
    "id": "C0013",
    "title": "Out Of Control Spending",
    "category": "The Office",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "OK, so now the last point on our agenda. Jill, let's go over the profit and loss statement.",
        "patternIds": [
          "C0013-P1",
          "C0013-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "Great. Well, the main issue here, as you can see, is that our expenses are through the roof.",
        "patternIds": [
          "C0013-P2",
          "C0013-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Let's see... These numbers are off the charts! What's going on here!",
        "patternIds": [
          "C0013-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Well, um, sir, the company expenditures on entertainment and travel are out of control. Look at these bills for example. Just this month we've paid over twenty thousand dollars for hotel charges!",
        "patternIds": [
          "C0013-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "OK, thank you. I'll look into it.",
        "patternIds": [
          "C0013-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "The list goes on and on. Here, this is a bill for five thousand dollars for spa treatments!",
        "patternIds": [
          "C0013-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Thank you; that will be all. I'll take care of it.",
        "patternIds": [
          "C0013-P6",
          "C0013-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "Look at this one sir, eight thousand dollars were spent in one night at a place called \"Wild Things\"?!"
      },
      {
        "speaker": "A",
        "text": "OK, I get it! Thank you for your very thorough analysis!",
        "patternIds": [
          "C0013-P11"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "go over",
        "type": "Phrasal verb",
        "def": "review or examine something carefully"
      },
      {
        "term": "through the roof",
        "type": "Phrase",
        "def": "extremely or suddenly high"
      },
      {
        "term": "off the charts",
        "type": "Phrase",
        "def": "far beyond the usual or expected level"
      },
      {
        "term": "expenditures",
        "type": "Plural noun",
        "def": "amounts of money spent on something"
      },
      {
        "term": "out of control",
        "type": "Phrase",
        "def": "no longer being managed or limited effectively"
      },
      {
        "term": "look into",
        "type": "Phrasal verb",
        "def": "investigate and gather information about something"
      },
      {
        "term": "go on and on",
        "type": "Phrase",
        "def": "continue for a long time, often longer than expected",
        "dialogueForms": [
          "goes on and on"
        ]
      },
      {
        "term": "take care of",
        "type": "Phrasal verb",
        "def": "deal with or resolve something"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "revenue",
        "type": "Uncountable noun",
        "def": "money received by a business from its activities"
      },
      {
        "term": "cash flow",
        "type": "Noun",
        "def": "the movement of money into and out of a business"
      },
      {
        "term": "the bottom line",
        "type": "Phrase",
        "def": "a company's net profit or final financial result"
      },
      {
        "term": "finances",
        "type": "Plural noun",
        "def": "money and the way it is managed"
      },
      {
        "term": "income",
        "type": "Uncountable noun",
        "def": "money earned by a person or business"
      },
      {
        "term": "assets",
        "type": "Plural noun",
        "def": "valuable things owned by a person or company"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0013-P1",
        "text": "Let's go over",
        "meaningZh": "我们来检查/过一遍……",
        "usageZh": "提议一起审阅信息或计划。",
        "examples": [
          "Let's go over the numbers.",
          "Let's go over the plan again."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "review",
          "work"
        ]
      },
      {
        "id": "C0013-P2",
        "text": "as you can see",
        "meaningZh": "正如你所看到的。",
        "usageZh": "指向明显的证据或情况。",
        "examples": [
          "As you can see, sales are improving.",
          "As you can see, the room is full."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "explanation"
        ]
      },
      {
        "id": "C0013-P3",
        "text": "What's going on here",
        "meaningZh": "这里怎么回事？",
        "usageZh": "询问异常情况或表达不满。",
        "examples": [
          "What's going on here? Why is everyone leaving?",
          "Can someone tell me what's going on here?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question",
          "problem"
        ]
      },
      {
        "id": "C0013-P4",
        "text": "I'll look into it",
        "meaningZh": "我会调查一下。",
        "usageZh": "承诺调查问题并寻找更多信息。",
        "examples": [
          "I'll look into the billing issue.",
          "I'll look into it and get back to you."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "investigation",
          "work"
        ]
      },
      {
        "id": "C0013-P5",
        "text": "The list goes on and on",
        "meaningZh": "类似情况还有很多。",
        "usageZh": "说明例子或问题多得列不完。",
        "examples": [
          "The complaints go on and on.",
          "The list of expenses goes on and on."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "emphasis"
        ]
      },
      {
        "id": "C0013-P6",
        "text": "That will be all",
        "meaningZh": "就这些了/你可以走了。",
        "usageZh": "正式结束谈话、服务或任务。",
        "examples": [
          "Thank you, that will be all.",
          "That will be all for today."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "closing",
          "formal"
        ]
      },
      {
        "id": "C0013-P7",
        "text": "the last point on our agenda",
        "meaningZh": "议程上的最后一项。",
        "usageZh": "会议中引出最后一个讨论事项。",
        "examples": [
          "The last point on our agenda is hiring.",
          "Now for the last point on our agenda."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "meeting",
          "work"
        ]
      },
      {
        "id": "C0013-P8",
        "text": "the main issue here",
        "meaningZh": "这里的主要问题。",
        "usageZh": "指出当前讨论的核心问题。",
        "examples": [
          "The main issue here is cost.",
          "The main issue here is timing."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "problem",
          "work"
        ]
      },
      {
        "id": "C0013-P9",
        "text": "for example",
        "meaningZh": "比如。",
        "usageZh": "引出例子。",
        "examples": [
          "Look at this bill, for example.",
          "Take this case, for example."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "example"
        ]
      },
      {
        "id": "C0013-P10",
        "text": "I'll take care of it",
        "meaningZh": "我会处理。",
        "usageZh": "承诺负责处理某事。",
        "examples": [
          "I'll take care of it.",
          "Don't worry, I'll take care of the bill."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "responsibility",
          "work"
        ]
      },
      {
        "id": "C0013-P11",
        "text": "I get it",
        "meaningZh": "我明白了。",
        "usageZh": "表示已经理解，不需要继续解释。",
        "examples": [
          "I get it, we need to cut costs.",
          "OK, I get it."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "understanding"
        ]
      }
    ]
  },
  {
    "id": "B0014",
    "title": "I'm in Debt",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hello, I'm here to see Mr. Corleone.",
        "patternIds": [
          "B0014-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Right this way, sir.",
        "patternIds": [
          "B0014-P7"
        ]
      },
      {
        "speaker": "C",
        "text": "Charlie! What can I do for you?",
        "patternIds": [
          "B0014-P2"
        ]
      },
      {
        "speaker": "B",
        "text": "Mr. Corleone, I'm really sorry to trouble you, but I need your help.",
        "patternIds": [
          "B0014-P3"
        ]
      },
      {
        "speaker": "C",
        "text": "Anything for you, Charlie! Your father was like a brother to me.",
        "patternIds": [
          "B0014-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "Well, sir, you see, this recession has hit me pretty hard; I lost my job and I'm in a lot of debt."
      },
      {
        "speaker": "C",
        "text": "I see..."
      },
      {
        "speaker": "B",
        "text": "Yeah, you know, I've got credit card bills, car payments, I've got to pay my mortgage; and on top of all that, I have to pay my son's college tuition.",
        "patternIds": [
          "B0014-P5",
          "B0014-P8"
        ]
      },
      {
        "speaker": "C",
        "text": "So you're asking for a loan.",
        "patternIds": [
          "B0014-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "Well, I just thought maybe you could help me out.",
        "patternIds": [
          "B0014-P6"
        ]
      },
      {
        "speaker": "C",
        "text": "What? At a time like this? I'm broke too, you know! You're not the only one who has been hit by the recession! I lost half my money in the stock market crash! Go on! Get outa here!",
        "patternIds": [
          "B0014-P10",
          "B0014-P11"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "trouble",
        "type": "Verb",
        "def": "disturb or bother someone"
      },
      {
        "term": "recession",
        "type": "Noun",
        "def": "a period when a country's economy performs poorly"
      },
      {
        "term": "hit me pretty hard",
        "type": "Phrase",
        "def": "have a strong negative effect on me"
      },
      {
        "term": "debt",
        "type": "Uncountable noun",
        "def": "money owed to another person, bank, or company"
      },
      {
        "term": "on top of all that",
        "type": "Phrase",
        "def": "in addition to everything already mentioned"
      },
      {
        "term": "broke",
        "type": "Adjective",
        "def": "having no money"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "borrow",
        "type": "Verb",
        "def": "take and use something temporarily with the intention of returning it"
      },
      {
        "term": "pay back",
        "type": "Phrasal verb",
        "def": "return money that was borrowed"
      },
      {
        "term": "a loan",
        "type": "Noun",
        "def": "an amount of money borrowed and expected to be repaid"
      },
      {
        "term": "take out a loan",
        "type": "Phrase",
        "def": "borrow money formally from a bank or lender"
      },
      {
        "term": "unemployed",
        "type": "Adjective",
        "def": "without a job"
      },
      {
        "term": "downturn",
        "type": "Noun",
        "def": "a period when economic or business activity becomes worse"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0014-P1",
        "text": "I'm here to see",
        "meaningZh": "我是来见……的。",
        "usageZh": "到办公室或接待处说明拜访对象。",
        "examples": [
          "I'm here to see Dr. Lee.",
          "We're here to see the manager."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "visit",
          "reception"
        ]
      },
      {
        "id": "B0014-P2",
        "text": "What can I do for you?",
        "meaningZh": "我能为你做什么？",
        "usageZh": "询问对方需要什么帮助。",
        "examples": [
          "What can I do for you today?",
          "Is there anything I can do for you?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "offer",
          "help"
        ]
      },
      {
        "id": "B0014-P3",
        "text": "I'm really sorry to trouble you, but",
        "meaningZh": "很抱歉打扰你，但是……",
        "usageZh": "在提出请求前礼貌致歉。",
        "examples": [
          "I'm sorry to trouble you, but I need some advice.",
          "I'm sorry to trouble you, but could you check this?"
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "polite",
          "request"
        ]
      },
      {
        "id": "B0014-P4",
        "text": "Anything for you",
        "meaningZh": "为你做什么都可以。",
        "usageZh": "热情表示愿意帮助关系亲近的人。",
        "examples": [
          "Anything for you, my friend.",
          "You know I would do anything for you."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "offer",
          "relationship"
        ]
      },
      {
        "id": "B0014-P5",
        "text": "on top of all that",
        "meaningZh": "除此之外，更糟的是……",
        "usageZh": "在已经列出的情况上再补充一项。",
        "examples": [
          "On top of all that, my car broke down.",
          "The job is stressful, and on top of all that, it pays badly."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "addition",
          "problem"
        ]
      },
      {
        "id": "B0014-P6",
        "text": "I just thought maybe you could",
        "meaningZh": "我只是想也许你可以……",
        "usageZh": "非常委婉地提出请求。",
        "examples": [
          "I just thought maybe you could help me.",
          "I thought maybe you could give me some advice."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "polite",
          "request"
        ]
      },
      {
        "id": "B0014-P7",
        "text": "Right this way",
        "meaningZh": "请这边走。",
        "usageZh": "接待或引路时使用。",
        "examples": [
          "Right this way, please.",
          "Your table is ready. Right this way."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "service",
          "direction"
        ]
      },
      {
        "id": "B0014-P8",
        "text": "I've got to pay",
        "meaningZh": "我得付……",
        "usageZh": "说明必须支付某项费用。",
        "examples": [
          "I've got to pay rent.",
          "I've got to pay my credit card bill."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "money",
          "obligation"
        ]
      },
      {
        "id": "B0014-P9",
        "text": "So you're asking for",
        "meaningZh": "所以你是在要……",
        "usageZh": "确认对方请求的核心内容。",
        "examples": [
          "So you're asking for more time.",
          "So you're asking for a loan."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "clarification",
          "request"
        ]
      },
      {
        "id": "B0014-P10",
        "text": "At a time like this?",
        "meaningZh": "在这种时候？",
        "usageZh": "表达对时机的不满或惊讶。",
        "examples": [
          "At a time like this?",
          "Why would you ask at a time like this?"
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "surprise",
          "timing"
        ]
      },
      {
        "id": "B0014-P11",
        "text": "You're not the only one",
        "meaningZh": "不只有你一个人。",
        "usageZh": "提醒对方别人也有类似处境。",
        "examples": [
          "You're not the only one with problems.",
          "You're not the only one who is tired."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "perspective"
        ]
      }
    ]
  },
  {
    "id": "C0015",
    "title": "I'm Sorry, I Love You",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Whoa, whoa, what's going on? Watch out!",
        "patternIds": [
          "C0015-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Hey, watch where you're going!",
        "patternIds": [
          "C0015-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh, no! I'm so sorry! Are you all right?",
        "patternIds": [
          "C0015-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "Oh... I don't know."
      },
      {
        "speaker": "A",
        "text": "I feel terrible, I really didn't mean to knock you over. My tire just exploded, and I lost control of my bike. Really, it was an accident. Please accept my apologies.",
        "patternIds": [
          "C0015-P4",
          "C0015-P5",
          "C0015-P7",
          "C0015-P8"
        ]
      },
      {
        "speaker": "B",
        "text": "Just let me try to stand up. SONG: Why do birds suddenly appear, every time you are near?",
        "patternIds": [
          "C0015-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "Are you okay?"
      },
      {
        "speaker": "B",
        "text": "Oh, wait a second, you seem really familiar, I think I know you from somewhere.",
        "patternIds": [
          "C0015-P10",
          "C0015-P11"
        ]
      },
      {
        "speaker": "A",
        "text": "Yeah, I think we have met somewhere before. That's right! We met at Aaron's place last weekend! What a coincidence! But anyway, I'm glad to see that you're not too badly hurt, and I should probably get going. I have a nine o'clock meeting.",
        "patternIds": [
          "C0015-P6",
          "C0015-P12"
        ]
      },
      {
        "speaker": "B",
        "text": "Ouch! My ankle! I think it's broken! You can't just leave me like this! Are you calling an ambulance?",
        "patternIds": [
          "C0015-P13"
        ]
      },
      {
        "speaker": "A",
        "text": "Nope, I'm canceling my appointment so that I can stay here with you. SONG: Do you remember when we met? That's the day I knew you were my pet. I wanna tell you how much I love you.",
        "patternIds": [
          "C0015-P14"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "feel terrible",
        "type": "Phrase",
        "def": "feel very sorry or upset about something"
      },
      {
        "term": "mean",
        "type": "Verb",
        "def": "intend or plan to do something"
      },
      {
        "term": "explode",
        "type": "Verb",
        "def": "suddenly burst or break apart violently"
      },
      {
        "term": "accident",
        "type": "Noun",
        "def": "an event that happens unintentionally"
      },
      {
        "term": "familiar",
        "type": "Adjective",
        "def": "recognized or known, although perhaps not clearly remembered"
      },
      {
        "term": "place",
        "type": "Noun",
        "def": "someone's home or house"
      },
      {
        "term": "coincidence",
        "type": "Noun",
        "def": "an unexpected situation in which related events happen at the same time"
      },
      {
        "term": "knock over",
        "type": "Phrasal verb",
        "def": "cause someone or something to fall",
        "dialogueForms": [
          "knock you over"
        ]
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "regret",
        "type": "Verb",
        "def": "feel sorry or sad about something that happened"
      },
      {
        "term": "apologetic",
        "type": "Adjective",
        "def": "showing that you are sorry"
      },
      {
        "term": "feel guilty",
        "type": "Phrase",
        "def": "feel responsible for doing something wrong"
      },
      {
        "term": "unfamiliar",
        "type": "Adjective",
        "def": "not known or recognized"
      },
      {
        "term": "love at first sight",
        "type": "Phrase",
        "def": "falling in love with someone the first time you see them"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0015-P1",
        "text": "What's going on?",
        "meaningZh": "发生什么事了？",
        "usageZh": "询问当前发生的事情。",
        "examples": [
          "What's going on outside?",
          "What's going on with the project?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "question"
        ]
      },
      {
        "id": "C0015-P2",
        "text": "Watch where you're going",
        "meaningZh": "看着点路。",
        "usageZh": "提醒或责备别人走路、开车时注意前方。",
        "examples": [
          "Watch where you're going next time.",
          "You should watch where you're going."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "warning"
        ]
      },
      {
        "id": "C0015-P3",
        "text": "Are you all right?",
        "meaningZh": "你没事吧？",
        "usageZh": "关心对方是否受伤或感觉不适。",
        "examples": [
          "Are you all right after the fall?",
          "You look upset. Are you all right?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "concern",
          "health"
        ]
      },
      {
        "id": "C0015-P4",
        "text": "I really didn't mean to",
        "meaningZh": "我真的不是故意要……",
        "usageZh": "为意外造成的结果道歉。",
        "examples": [
          "I didn't mean to hurt you.",
          "I really didn't mean to interrupt."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "apology"
        ]
      },
      {
        "id": "C0015-P5",
        "text": "Please accept my apologies",
        "meaningZh": "请接受我的道歉。",
        "usageZh": "较正式、诚恳地道歉。",
        "examples": [
          "Please accept my apologies for the delay.",
          "Please accept our sincere apologies."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "apology",
          "formal"
        ]
      },
      {
        "id": "C0015-P6",
        "text": "I think we have met somewhere before",
        "meaningZh": "我觉得我们以前在哪里见过。",
        "usageZh": "认出一个似曾相识的人时使用。",
        "examples": [
          "I think we have met before.",
          "Haven't we met somewhere before?"
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "meeting",
          "recognition"
        ]
      },
      {
        "id": "C0015-P7",
        "text": "I feel terrible",
        "meaningZh": "我非常过意不去。",
        "usageZh": "为造成麻烦或伤害表达内疚。",
        "examples": [
          "I feel terrible about the mistake.",
          "I feel terrible for being late."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "apology",
          "feeling"
        ]
      },
      {
        "id": "C0015-P8",
        "text": "It was an accident",
        "meaningZh": "这是个意外。",
        "usageZh": "说明事情不是故意造成的。",
        "examples": [
          "It was an accident.",
          "I broke it, but it was an accident."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "explanation"
        ]
      },
      {
        "id": "C0015-P9",
        "text": "let me try to",
        "meaningZh": "让我试着……",
        "usageZh": "请求机会尝试做某事。",
        "examples": [
          "Let me try to stand up.",
          "Let me try to explain."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "attempt"
        ]
      },
      {
        "id": "C0015-P10",
        "text": "you seem really familiar",
        "meaningZh": "你看起来很眼熟。",
        "usageZh": "表达对方似曾相识。",
        "examples": [
          "You seem really familiar.",
          "This place seems really familiar."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "recognition"
        ]
      },
      {
        "id": "C0015-P11",
        "text": "I know you from somewhere",
        "meaningZh": "我好像在哪儿认识你。",
        "usageZh": "想不起具体来源时使用。",
        "examples": [
          "I know you from somewhere.",
          "Don't I know you from somewhere?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "recognition"
        ]
      },
      {
        "id": "C0015-P12",
        "text": "I'm glad to see that",
        "meaningZh": "我很高兴看到……",
        "usageZh": "表达对某个结果感到放心或开心。",
        "examples": [
          "I'm glad to see that you're OK.",
          "I'm glad to see that it worked."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "relief"
        ]
      },
      {
        "id": "C0015-P13",
        "text": "You can't just leave me like this",
        "meaningZh": "你不能就这样丢下我。",
        "usageZh": "强烈要求对方不要离开或不管。",
        "examples": [
          "You can't just leave me like this.",
          "You can't just quit now."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "complaint"
        ]
      },
      {
        "id": "C0015-P14",
        "text": "so that I can",
        "meaningZh": "这样我就可以……",
        "usageZh": "说明目的。",
        "examples": [
          "I left early so that I could rest.",
          "Send it now so that I can review it."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "purpose"
        ]
      }
    ]
  },
  {
    "id": "B0016",
    "title": "Turn Left Here!",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hurry up, get in.",
        "patternIds": [
          "B0016-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "I'm in, let's go!"
      },
      {
        "speaker": "A",
        "text": "OK, make a left here... no wait, I meant make a right. Come on, speed up!",
        "patternIds": [
          "B0016-P8"
        ]
      },
      {
        "speaker": "B",
        "text": "Geez! What's the rush?",
        "patternIds": [
          "B0016-P1"
        ]
      },
      {
        "speaker": "A",
        "text": "Don't worry about it, just drive. Oh, no, the light is about to change... step on it!",
        "patternIds": [
          "B0016-P2",
          "B0016-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "Are you nuts! I'm not going to run a red light!",
        "patternIds": [
          "B0016-P3"
        ]
      },
      {
        "speaker": "A",
        "text": "Whatever. Just turn right here... The freeway will be packed at this hour... let's take a side street. Go on! Get out of our way! Move, move!",
        "patternIds": [
          "B0016-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "What's your problem! Geez. Having a fit is not going to help!",
        "patternIds": [
          "B0016-P4"
        ]
      },
      {
        "speaker": "A",
        "text": "Here, I know a short cut... just go down here, and we'll cut through Ashburn Heights. Let's go, let's go! Watch out for that lady!",
        "patternIds": [
          "B0016-P11"
        ]
      },
      {
        "speaker": "B",
        "text": "I'm going as fast as I can!",
        "patternIds": [
          "B0016-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Yes! We made it. 5:58, just before the library closes.",
        "patternIds": [
          "B0016-P6",
          "B0016-P12"
        ]
      },
      {
        "speaker": "B",
        "text": "You're such a geek!"
      }
    ],
    "vocabulary": [
      {
        "term": "hurry up",
        "type": "Phrasal verb",
        "def": "move or act faster"
      },
      {
        "term": "make a left",
        "type": "Phrase",
        "def": "turn left"
      },
      {
        "term": "step on it",
        "type": "Phrase",
        "def": "drive or move much faster"
      },
      {
        "term": "nuts",
        "type": "Adjective",
        "def": "crazy or unreasonable"
      },
      {
        "term": "speed up",
        "type": "Phrasal verb",
        "def": "go faster"
      },
      {
        "term": "have a fit",
        "type": "Phrase",
        "def": "become extremely angry or upset",
        "dialogueForms": [
          "having a fit"
        ]
      },
      {
        "term": "cut through",
        "type": "Phrasal verb",
        "def": "take a shorter route through a place",
        "dialogueForms": [
          "cut through"
        ]
      },
      {
        "term": "packed",
        "type": "Adjective",
        "def": "extremely crowded or full"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "road rage",
        "type": "Noun",
        "def": "extreme anger toward other drivers while driving"
      },
      {
        "term": "back street",
        "type": "Noun",
        "def": "a small street away from the main roads"
      },
      {
        "term": "u-turn",
        "type": "Noun",
        "def": "a turn that makes a vehicle face the opposite direction"
      },
      {
        "term": "back up",
        "type": "Phrasal verb",
        "def": "move a vehicle backward"
      },
      {
        "term": "pass",
        "type": "Verb",
        "def": "drive past another vehicle"
      },
      {
        "term": "park",
        "type": "Verb",
        "def": "stop a vehicle and leave it in a place"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0016-P1",
        "text": "What's the rush?",
        "meaningZh": "急什么？",
        "usageZh": "询问对方为什么如此着急。",
        "examples": [
          "What's the rush? We have plenty of time.",
          "Why are you running? What's the rush?"
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "question",
          "urgency"
        ]
      },
      {
        "id": "B0016-P2",
        "text": "about to change",
        "meaningZh": "马上要变了。",
        "usageZh": "表示某事即将发生变化。",
        "examples": [
          "The weather is about to change.",
          "The light is about to change."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "imminent"
        ]
      },
      {
        "id": "B0016-P3",
        "text": "I'm not going to",
        "meaningZh": "我不会/不打算……",
        "usageZh": "明确拒绝或表达没有某个计划。",
        "examples": [
          "I'm not going to argue.",
          "I'm not going to miss the meeting."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "refusal",
          "future"
        ]
      },
      {
        "id": "B0016-P4",
        "text": "What's your problem",
        "meaningZh": "你怎么回事？",
        "usageZh": "生气或困惑地质问对方。",
        "examples": [
          "What's your problem today?",
          "Hey, what's your problem?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "conflict",
          "question"
        ]
      },
      {
        "id": "B0016-P5",
        "text": "I'm going as fast as I can",
        "meaningZh": "我已经尽可能快了。",
        "usageZh": "表示自己正在尽最大努力加快速度。",
        "examples": [
          "I'm working as fast as I can.",
          "We're moving as fast as we can."
        ],
        "lineRefs": [
          10
        ],
        "tags": [
          "effort",
          "speed"
        ]
      },
      {
        "id": "B0016-P6",
        "text": "We made it",
        "meaningZh": "我们赶上了/成功到了。",
        "usageZh": "成功到达或完成某事时使用。",
        "examples": [
          "We made it just in time.",
          "It was difficult, but we made it."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "success",
          "arrival"
        ]
      },
      {
        "id": "B0016-P7",
        "text": "Hurry up",
        "meaningZh": "快点。",
        "usageZh": "催促对方加快速度。",
        "examples": [
          "Hurry up, we are late.",
          "Hurry up and get in."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "urgency"
        ]
      },
      {
        "id": "B0016-P8",
        "text": "I meant",
        "meaningZh": "我是说……",
        "usageZh": "修正自己刚才说的话。",
        "examples": [
          "I meant turn right.",
          "Sorry, I meant tomorrow."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "correction"
        ]
      },
      {
        "id": "B0016-P9",
        "text": "Don't worry about it",
        "meaningZh": "别担心。",
        "usageZh": "让对方不要在意或不要问太多。",
        "examples": [
          "Don't worry about it.",
          "Don't worry about the details."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "reassurance"
        ]
      },
      {
        "id": "B0016-P10",
        "text": "Let's take",
        "meaningZh": "我们走/选……吧。",
        "usageZh": "提出选择路线或方案。",
        "examples": [
          "Let's take a taxi.",
          "Let's take a side street."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "suggestion"
        ]
      },
      {
        "id": "B0016-P11",
        "text": "Watch out for",
        "meaningZh": "小心……",
        "usageZh": "提醒对方注意危险或障碍。",
        "examples": [
          "Watch out for that car.",
          "Watch out for the step."
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "warning"
        ]
      },
      {
        "id": "B0016-P12",
        "text": "just before",
        "meaningZh": "刚好在……之前。",
        "usageZh": "说明某事发生在某个时间点之前。",
        "examples": [
          "We arrived just before lunch.",
          "I called just before the meeting."
        ],
        "lineRefs": [
          11
        ],
        "tags": [
          "time"
        ]
      }
    ]
  },
  {
    "id": "B0017",
    "title": "Here Comes the Bride",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "I can't believe that Anthony is finally getting married!",
        "patternIds": [
          "B0017-P1",
          "B0017-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah well it's about time! He's been living with his parents for 40 years!",
        "patternIds": [
          "B0017-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "Don't be mean. Look here come the bridesmaids! Their dresses look beautiful!",
        "patternIds": [
          "B0017-P3",
          "B0017-P8"
        ]
      },
      {
        "speaker": "B",
        "text": "Who are those kids walking down the aisle?",
        "patternIds": [
          "B0017-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "That's the flower girl and the ring bearer. I'm pretty sure they're the groom's niece and nephew. Oh, they look so cute!",
        "patternIds": [
          "B0017-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "I just hope the priest makes it quick. I'm starving. I hope the food's good at the reception.",
        "patternIds": [
          "B0017-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "That's all you ever think about, food! Oh, I think the bride's coming now! She looks gorgeous. Wait, what's she doing? Where's she going?",
        "patternIds": [
          "B0017-P10",
          "B0017-P11"
        ]
      },
      {
        "speaker": "B",
        "text": "Oh great! Does this mean that the reception is canceled?",
        "patternIds": [
          "B0017-P6"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "married",
        "type": "Adjective",
        "def": "joined to another person in marriage"
      },
      {
        "term": "it's about time",
        "type": "Phrase",
        "def": "used to say something should finally happen after a long wait"
      },
      {
        "term": "bridesmaid",
        "type": "Noun",
        "def": "a woman who assists the bride at a wedding"
      },
      {
        "term": "aisle",
        "type": "Noun",
        "def": "a passage between rows of seats"
      },
      {
        "term": "flower girl",
        "type": "Noun",
        "def": "a young girl who scatters flower petals during a wedding ceremony"
      },
      {
        "term": "ring bearer",
        "type": "Noun",
        "def": "a child who carries the wedding rings during a ceremony"
      },
      {
        "term": "reception",
        "type": "Noun",
        "def": "a party held after a wedding ceremony"
      },
      {
        "term": "groom",
        "type": "Noun",
        "def": "a man who is getting married"
      },
      {
        "term": "bride",
        "type": "Noun",
        "def": "a woman who is getting married"
      },
      {
        "term": "gorgeous",
        "type": "Adjective",
        "def": "very beautiful or attractive"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "groomsman",
        "type": "Noun",
        "def": "a man who assists the groom at a wedding"
      },
      {
        "term": "maid of honor",
        "type": "Noun",
        "def": "the bride's main attendant at a wedding"
      },
      {
        "term": "best man",
        "type": "Noun",
        "def": "the groom's main attendant at a wedding"
      },
      {
        "term": "ushers",
        "type": "Plural noun",
        "def": "people who help guests find their seats"
      },
      {
        "term": "vows",
        "type": "Plural noun",
        "def": "promises that a couple make to each other during a wedding ceremony"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0017-P1",
        "text": "I can't believe that",
        "meaningZh": "我真不敢相信……",
        "usageZh": "表达惊讶或难以置信。",
        "examples": [
          "I can't believe that you remembered.",
          "I can't believe that it's already Friday."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "surprise"
        ]
      },
      {
        "id": "B0017-P2",
        "text": "It's about time",
        "meaningZh": "早该如此了。",
        "usageZh": "表示某事等了很久，终于发生。",
        "examples": [
          "It's about time you arrived.",
          "It's about time we replaced this computer."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "time",
          "relief"
        ]
      },
      {
        "id": "B0017-P3",
        "text": "Don't be mean",
        "meaningZh": "别这么刻薄。",
        "usageZh": "劝别人不要说伤人的话。",
        "examples": [
          "Don't be mean to your brother.",
          "Come on, don't be mean."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "advice",
          "behavior"
        ]
      },
      {
        "id": "B0017-P4",
        "text": "I'm pretty sure",
        "meaningZh": "我很确定。",
        "usageZh": "较有把握但仍保留一点不确定性。",
        "examples": [
          "I'm pretty sure this is the right way.",
          "I'm pretty sure we've met before."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "certainty"
        ]
      },
      {
        "id": "B0017-P5",
        "text": "I just hope",
        "meaningZh": "我只希望……",
        "usageZh": "表达对未来结果的希望。",
        "examples": [
          "I just hope everyone is safe.",
          "I just hope the food is good."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "hope"
        ]
      },
      {
        "id": "B0017-P6",
        "text": "Does this mean that",
        "meaningZh": "这是否意味着……？",
        "usageZh": "询问某件事产生的结果或含义。",
        "examples": [
          "Does this mean that we can leave?",
          "Does this mean that the meeting is canceled?"
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "question",
          "meaning"
        ]
      },
      {
        "id": "B0017-P7",
        "text": "finally getting married",
        "meaningZh": "终于要结婚了。",
        "usageZh": "表达某人终于进入婚姻状态。",
        "examples": [
          "He is finally getting married.",
          "They are finally moving in together."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "wedding",
          "life"
        ]
      },
      {
        "id": "B0017-P8",
        "text": "here come",
        "meaningZh": "……来了。",
        "usageZh": "指出某人或某物正在过来。",
        "examples": [
          "Here come the guests.",
          "Here comes the bus."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "attention"
        ]
      },
      {
        "id": "B0017-P9",
        "text": "Who are those",
        "meaningZh": "那些是谁？",
        "usageZh": "询问一组人的身份。",
        "examples": [
          "Who are those kids?",
          "Who are those people by the door?"
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "question",
          "people"
        ]
      },
      {
        "id": "B0017-P10",
        "text": "That's all you ever think about",
        "meaningZh": "你脑子里只想着这个。",
        "usageZh": "抱怨对方总是想着同一件事。",
        "examples": [
          "That's all you ever think about.",
          "Food is all you ever talk about."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "complaint"
        ]
      },
      {
        "id": "B0017-P11",
        "text": "Wait, what's she doing?",
        "meaningZh": "等等，她在干什么？",
        "usageZh": "看到意外动作时表达惊讶。",
        "examples": [
          "Wait, what's she doing?",
          "Wait, what's going on?"
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "surprise"
        ]
      }
    ]
  },
  {
    "id": "D0018",
    "title": "Protest!",
    "category": "Upper-Intermediate",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "This is Action 5 News reporter Sarah O'Connell reporting live from Washington, D.C. where a protest has broken out. Thousands of angry citizens are protesting against the proposed bailout of the auto manufacturing industry! Sir, sir, Sarah O'Connell, Action 5 News. Can you tell us what's happening?",
        "patternIds": [
          "D0018-P1",
          "D0018-P2"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, yeah, we're here because we feel this is an injustice! The financial irresponsibility of big business has to stop! We're here to show the government that we don't like the way that they're spending our tax dollars!",
        "patternIds": [
          "D0018-P7",
          "D0018-P8",
          "D0018-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "Sir, but what exactly is making everyone so angry?",
        "patternIds": [
          "D0018-P3"
        ]
      },
      {
        "speaker": "B",
        "text": "It's an absolute outrage, Sarah, the US government wants to give 25 billion dollars of taxpayers' money to the auto industry. These are companies that have been mismanaged and are now nearly bankrupt."
      },
      {
        "speaker": "A",
        "text": "I see. But, many supporters of the bailout argue that it could help save the jobs of millions of hardworking Americans.",
        "patternIds": [
          "D0018-P10"
        ]
      },
      {
        "speaker": "B",
        "text": "That may be true, and I for one don't want to see anyone lose their job, but how can these CEOs ask for a bailout when they're making millions of dollars? And then, they have the nerve to fly to Washington in private jets! This costs hundreds of thousands of dollars! And they're asking for money! That is just not right!",
        "patternIds": [
          "D0018-P4",
          "D0018-P5",
          "D0018-P6",
          "D0018-P11",
          "D0018-P12"
        ]
      },
      {
        "speaker": "A",
        "text": "Good point. This is Sarah O'Connell reporting live from Washington D.C., back to you, Tom.",
        "patternIds": [
          "D0018-P13"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "protest",
        "type": "Noun",
        "def": "an event where people gather to publicly express disapproval"
      },
      {
        "term": "break out",
        "type": "Phrasal verb",
        "def": "start suddenly",
        "dialogueForms": [
          "broken out"
        ]
      },
      {
        "term": "bailout",
        "type": "Noun",
        "def": "financial help given to save a company from serious money problems"
      },
      {
        "term": "injustice",
        "type": "Noun",
        "def": "an unfair situation or action"
      },
      {
        "term": "outrage",
        "type": "Noun",
        "def": "an action or situation that causes strong anger because it is morally wrong"
      },
      {
        "term": "mismanage",
        "type": "Verb",
        "def": "manage something badly"
      },
      {
        "term": "have the nerve",
        "type": "Phrase",
        "def": "dare to do something considered rude or unreasonable"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "placard",
        "type": "Noun",
        "def": "a sign carried in public, especially during a protest"
      },
      {
        "term": "rally",
        "type": "Noun",
        "def": "a public meeting held in support of or opposition to something"
      },
      {
        "term": "demonstration",
        "type": "Noun",
        "def": "an organized public event showing support for or opposition to something"
      },
      {
        "term": "demonstrators",
        "type": "Plural noun",
        "def": "people who take part in a public protest or demonstration"
      },
      {
        "term": "opponent",
        "type": "Noun",
        "def": "a person who opposes an idea, action, or person"
      },
      {
        "term": "proponent",
        "type": "Noun",
        "def": "a person who supports an idea or proposal"
      }
    ],
    "commonPatterns": [
      {
        "id": "D0018-P1",
        "text": "reporting live from",
        "meaningZh": "正在从……进行现场报道。",
        "usageZh": "新闻记者介绍现场报道地点。",
        "examples": [
          "This is Anna reporting live from London.",
          "We are reporting live from the scene."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "news",
          "reporting"
        ]
      },
      {
        "id": "D0018-P2",
        "text": "Can you tell us what's happening?",
        "meaningZh": "你能告诉我们发生了什么吗？",
        "usageZh": "采访或询问现场情况。",
        "examples": [
          "Can you tell me what's happening?",
          "Can you tell us what happened here?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "question",
          "interview"
        ]
      },
      {
        "id": "D0018-P3",
        "text": "what exactly is making",
        "meaningZh": "究竟是什么导致……？",
        "usageZh": "要求对方更具体地解释原因。",
        "examples": [
          "What exactly is making you nervous?",
          "What exactly is causing the delay?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "question",
          "cause"
        ]
      },
      {
        "id": "D0018-P4",
        "text": "That may be true",
        "meaningZh": "那可能是真的，不过……",
        "usageZh": "先承认对方观点，再提出不同意见。",
        "examples": [
          "That may be true, but we need more evidence.",
          "That may be true for some people."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "discussion",
          "contrast"
        ]
      },
      {
        "id": "D0018-P5",
        "text": "I for one",
        "meaningZh": "至少我本人……",
        "usageZh": "强调自己的个人立场。",
        "examples": [
          "I for one don't agree.",
          "I for one would welcome the change."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "opinion",
          "emphasis"
        ]
      },
      {
        "id": "D0018-P6",
        "text": "have the nerve to",
        "meaningZh": "竟然有脸/胆敢……",
        "usageZh": "强烈批评某人做出无礼或大胆的事情。",
        "examples": [
          "He had the nerve to blame me.",
          "They have the nerve to ask for more money."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "criticism",
          "emphasis"
        ]
      },
      {
        "id": "D0018-P7",
        "text": "We're here because",
        "meaningZh": "我们在这里是因为……",
        "usageZh": "说明参与某事的原因。",
        "examples": [
          "We're here because we care.",
          "We're here because we need answers."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "reason"
        ]
      },
      {
        "id": "D0018-P8",
        "text": "has to stop",
        "meaningZh": "必须停止。",
        "usageZh": "强烈表达某事不应继续。",
        "examples": [
          "This has to stop.",
          "The waste has to stop."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "opinion",
          "emphasis"
        ]
      },
      {
        "id": "D0018-P9",
        "text": "we don't like the way",
        "meaningZh": "我们不喜欢……的方式。",
        "usageZh": "表达对某种做法的不满。",
        "examples": [
          "We don't like the way they handled it.",
          "I don't like the way he talks to people."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "opinion"
        ]
      },
      {
        "id": "D0018-P10",
        "text": "many supporters of the bailout argue that",
        "meaningZh": "许多支持者认为……",
        "usageZh": "转述支持方观点。",
        "examples": [
          "Many supporters argue that it will create jobs.",
          "Some people argue that this is necessary."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "argument",
          "formal"
        ]
      },
      {
        "id": "D0018-P11",
        "text": "how can",
        "meaningZh": "怎么能……？",
        "usageZh": "带有质疑或批评意味地提问。",
        "examples": [
          "How can they ask for more money?",
          "How can you say that?"
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "question",
          "criticism"
        ]
      },
      {
        "id": "D0018-P12",
        "text": "That is just not right",
        "meaningZh": "那就是不对。",
        "usageZh": "明确表达某事不合理或不道德。",
        "examples": [
          "That is just not right.",
          "Charging twice is just not right."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "opinion"
        ]
      },
      {
        "id": "D0018-P13",
        "text": "Good point",
        "meaningZh": "说得有道理。",
        "usageZh": "认可对方观点。",
        "examples": [
          "Good point.",
          "That's a good point."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "agreement"
        ]
      }
    ]
  },
  {
    "id": "C0019",
    "title": "Christmas Chronicles I",
    "category": "The Weekend",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "I hate working on Christmas Eve! Whoa! Get a load of this guy! Come in central, I think we've got ourselves a situation here.",
        "patternIds": [
          "C0019-P1",
          "C0019-P2",
          "C0019-P7"
        ]
      },
      {
        "speaker": "B",
        "text": "License and registration please. Have you been drinking tonight, sir?",
        "patternIds": [
          "C0019-P8",
          "C0019-P9"
        ]
      },
      {
        "speaker": "A",
        "text": "I had one or two glasses of eggnog, but nothing else."
      },
      {
        "speaker": "B",
        "text": "Step out of the vehicle, please. Sir, what do you have in the back?",
        "patternIds": [
          "C0019-P3"
        ]
      },
      {
        "speaker": "A",
        "text": "Just a few Christmas gifts, 'tis the season, after all!"
      },
      {
        "speaker": "B",
        "text": "Don't take that tone with me. Do you have an invoice for these items?",
        "patternIds": [
          "C0019-P4",
          "C0019-P10"
        ]
      },
      {
        "speaker": "A",
        "text": "Umm... no... I make these in my workshop in the North Pole!"
      },
      {
        "speaker": "B",
        "text": "You are under arrest, sir. You have the right to remain silent. You better not pout, you better not cry. Anything you say can and will be used against you. You have the right to an attorney; if you cannot afford one, the state will appoint one for you.",
        "patternIds": [
          "C0019-P5",
          "C0019-P6",
          "C0019-P11",
          "C0019-P12"
        ]
      },
      {
        "speaker": "A",
        "text": "You can't take me to jail! What about my sleigh? It's Christmas Eve! I have presents to deliver! Rudolph! Prancer! Dancer! Get help!",
        "patternIds": [
          "C0019-P13"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "get a load of",
        "type": "Phrase",
        "def": "look at or notice something surprising"
      },
      {
        "term": "license",
        "type": "Noun",
        "def": "an official document giving permission to drive a vehicle"
      },
      {
        "term": "eggnog",
        "type": "Uncountable noun",
        "def": "a traditional Christmas drink made with eggs, cream, sugar, and often alcohol"
      },
      {
        "term": "vehicle",
        "type": "Noun",
        "def": "a machine used to transport people or goods, such as a car or truck"
      },
      {
        "term": "step out",
        "type": "Phrasal verb",
        "def": "leave or come out of a place briefly"
      },
      {
        "term": "take that tone",
        "type": "Phrase",
        "def": "speak in a particular, usually disrespectful, manner"
      },
      {
        "term": "invoice",
        "type": "Noun",
        "def": "an official document listing goods or services and the amount owed"
      },
      {
        "term": "arrest",
        "type": "Noun",
        "def": "the legal act of taking someone into police custody"
      },
      {
        "term": "pout",
        "type": "Verb",
        "def": "push out your lips to show unhappiness or annoyance"
      },
      {
        "term": "sleigh",
        "type": "Noun",
        "def": "an open vehicle pulled over snow or ice"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "handcuffs",
        "type": "Plural noun",
        "def": "two linked metal rings used by police to secure a person's wrists"
      },
      {
        "term": "prison",
        "type": "Noun",
        "def": "a building where criminals are kept as punishment"
      },
      {
        "term": "read someone's rights",
        "type": "Phrase",
        "def": "tell an arrested person about their legal rights"
      },
      {
        "term": "DUI",
        "type": "Abbreviation",
        "def": "driving under the influence of alcohol or drugs"
      },
      {
        "term": "speeding ticket",
        "type": "Noun",
        "def": "a penalty notice issued for driving faster than the legal limit"
      }
    ],
    "commonPatterns": [
      {
        "id": "C0019-P1",
        "text": "Get a load of this",
        "meaningZh": "看看这个。",
        "usageZh": "吸引别人注意令人惊讶或有趣的事。",
        "examples": [
          "Get a load of this car.",
          "You have to get a load of this story."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "attention",
          "surprise"
        ]
      },
      {
        "id": "C0019-P2",
        "text": "I think we've got ourselves",
        "meaningZh": "我想我们碰上了……",
        "usageZh": "口语中表示发现或遇到了某种情况。",
        "examples": [
          "I think we've got ourselves a problem.",
          "Looks like we've got ourselves a winner."
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "situation",
          "informal"
        ]
      },
      {
        "id": "C0019-P3",
        "text": "Step out of",
        "meaningZh": "请从……出来。",
        "usageZh": "要求某人离开车辆或空间。",
        "examples": [
          "Please step out of the car.",
          "Step out of the room for a moment."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "instruction"
        ]
      },
      {
        "id": "C0019-P4",
        "text": "Don't take that tone with me",
        "meaningZh": "别用那种语气跟我说话。",
        "usageZh": "制止对方使用不尊重的语气。",
        "examples": [
          "Don't take that tone with your mother.",
          "Please don't take that tone with me."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "conflict",
          "tone"
        ]
      },
      {
        "id": "C0019-P5",
        "text": "You are under arrest",
        "meaningZh": "你被逮捕了。",
        "usageZh": "警察正式告知某人已被逮捕。",
        "examples": [
          "You are under arrest for theft.",
          "Sir, you are under arrest."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "police",
          "formal"
        ]
      },
      {
        "id": "C0019-P6",
        "text": "You have the right to",
        "meaningZh": "你有权……",
        "usageZh": "正式说明某人的权利。",
        "examples": [
          "You have the right to remain silent.",
          "You have the right to ask questions."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "rights",
          "formal"
        ]
      },
      {
        "id": "C0019-P7",
        "text": "working on Christmas Eve",
        "meaningZh": "圣诞夜还在工作。",
        "usageZh": "表达在节假日仍需工作的情况。",
        "examples": [
          "I hate working on Christmas Eve.",
          "Are you working on New Year’s Eve?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "holiday",
          "work"
        ]
      },
      {
        "id": "C0019-P8",
        "text": "License and registration please",
        "meaningZh": "请出示驾照和车辆登记证。",
        "usageZh": "警察拦车时的固定表达。",
        "examples": [
          "License and registration please.",
          "May I see your license and registration?"
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "police",
          "driving"
        ]
      },
      {
        "id": "C0019-P9",
        "text": "Have you been drinking",
        "meaningZh": "你喝酒了吗？",
        "usageZh": "询问对方是否饮酒。",
        "examples": [
          "Have you been drinking tonight?",
          "Have you been drinking?"
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "question",
          "police"
        ]
      },
      {
        "id": "C0019-P10",
        "text": "Don't take that tone with me",
        "meaningZh": "别用那种语气跟我说话。",
        "usageZh": "制止对方不礼貌的语气。",
        "examples": [
          "Don't take that tone with me.",
          "Please don't take that tone."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "tone",
          "conflict"
        ]
      },
      {
        "id": "C0019-P11",
        "text": "Anything you say can and will be used against you",
        "meaningZh": "你说的任何话都可能成为对你不利的证据。",
        "usageZh": "法律场景中告知权利的固定表达。",
        "examples": [
          "Anything you say can and will be used against you.",
          "What you say may be used against you."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "legal",
          "formal"
        ]
      },
      {
        "id": "C0019-P12",
        "text": "if you cannot afford one",
        "meaningZh": "如果你负担不起。",
        "usageZh": "说明在无力支付时的条件。",
        "examples": [
          "If you cannot afford one, we can help.",
          "If you cannot afford a lawyer, one will be provided."
        ],
        "lineRefs": [
          8
        ],
        "tags": [
          "condition",
          "formal"
        ]
      },
      {
        "id": "C0019-P13",
        "text": "What about",
        "meaningZh": "那……怎么办？",
        "usageZh": "询问另一个人或事的情况。",
        "examples": [
          "What about my car?",
          "What about tomorrow?"
        ],
        "lineRefs": [
          9
        ],
        "tags": [
          "question"
        ]
      }
    ]
  },
  {
    "id": "B0020",
    "title": "I Can See Clearly Now",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hello, Arthur. What seems to be the problem?",
        "patternIds": [
          "B0020-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Hey doc. Well, I think I might need glasses. I'm getting headaches, and I really struggle to see things that are far away. But I have always had 20/20 vision.",
        "patternIds": [
          "B0020-P2",
          "B0020-P7",
          "B0020-P8"
        ]
      },
      {
        "speaker": "A",
        "text": "Sounds like you may be far-sighted. OK, then, cover your left eye and read the chart in front of you.",
        "patternIds": [
          "B0020-P3",
          "B0020-P9"
        ]
      },
      {
        "speaker": "B",
        "text": "Mmm... X, E, R, 3, a question mark, and I can't quite make out the other symbol but I think it's the peace sign.",
        "patternIds": [
          "B0020-P4",
          "B0020-P10"
        ]
      },
      {
        "speaker": "A",
        "text": "Wow, Arthur! You're as blind as a bat!",
        "patternIds": [
          "B0020-P5"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah, I know, my vision is really blurry at times.",
        "patternIds": [
          "B0020-P11"
        ]
      },
      {
        "speaker": "A",
        "text": "Ok then, head on over to the other room and pick out some frames while I fill out your prescription.",
        "patternIds": [
          "B0020-P6",
          "B0020-P12"
        ]
      },
      {
        "speaker": "B",
        "text": "Thanks doc!"
      },
      {
        "speaker": "A",
        "text": "Arthur, that's the bathroom."
      }
    ],
    "vocabulary": [
      {
        "term": "seem to be",
        "type": "Phrase",
        "def": "appear to be",
        "dialogueForms": [
          "seems to be"
        ]
      },
      {
        "term": "struggle",
        "type": "Verb",
        "def": "try very hard to do something difficult"
      },
      {
        "term": "20/20 vision",
        "type": "Phrase",
        "def": "normal, clear eyesight measured at twenty feet"
      },
      {
        "term": "make out",
        "type": "Phrasal verb",
        "def": "see or understand something with difficulty"
      },
      {
        "term": "far-sighted",
        "type": "Adjective",
        "def": "able to see distant objects more clearly than nearby ones"
      },
      {
        "term": "as blind as a bat",
        "type": "Phrase",
        "def": "having very poor eyesight"
      },
      {
        "term": "vision",
        "type": "Noun",
        "def": "the ability to see"
      },
      {
        "term": "blurry",
        "type": "Adjective",
        "def": "not clear or sharply focused"
      },
      {
        "term": "pick out",
        "type": "Phrasal verb",
        "def": "choose something from several options"
      },
      {
        "term": "prescription",
        "type": "Noun",
        "def": "written instructions from a medical professional for medicine or corrective lenses"
      }
    ],
    "supplementaryVocabulary": [
      {
        "term": "check-up",
        "type": "Noun",
        "def": "a routine medical examination"
      },
      {
        "term": "short-sighted",
        "type": "Adjective",
        "def": "unable to see distant objects clearly, especially in British English"
      },
      {
        "term": "nearsighted",
        "type": "Adjective",
        "def": "unable to see distant objects clearly, especially in American English"
      },
      {
        "term": "contacts",
        "type": "Plural noun",
        "def": "contact lenses worn directly on the eyes to improve vision"
      },
      {
        "term": "optometrist",
        "type": "Noun",
        "def": "a healthcare professional who examines eyes and tests vision"
      },
      {
        "term": "prescribe",
        "type": "Verb",
        "def": "officially recommend a medicine or treatment"
      },
      {
        "term": "lenses",
        "type": "Plural noun",
        "def": "clear curved pieces of glass or plastic that help improve vision"
      }
    ],
    "commonPatterns": [
      {
        "id": "B0020-P1",
        "text": "What seems to be the problem?",
        "meaningZh": "看起来是什么问题？",
        "usageZh": "医生、客服或维修人员询问问题。",
        "examples": [
          "What seems to be the problem today?",
          "What seems to be the problem with the car?"
        ],
        "lineRefs": [
          1
        ],
        "tags": [
          "question",
          "service"
        ]
      },
      {
        "id": "B0020-P2",
        "text": "I think I might need",
        "meaningZh": "我想我可能需要……",
        "usageZh": "不确定地表达自己的需求或判断。",
        "examples": [
          "I think I might need some help.",
          "I think I might need a new prescription."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "uncertainty",
          "need"
        ]
      },
      {
        "id": "B0020-P3",
        "text": "Sounds like you may be",
        "meaningZh": "听起来你可能是……",
        "usageZh": "根据对方描述做初步判断。",
        "examples": [
          "Sounds like you may be tired.",
          "It sounds like you may be right."
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "inference"
        ]
      },
      {
        "id": "B0020-P4",
        "text": "I can't quite make out",
        "meaningZh": "我看不太清/听不太清……",
        "usageZh": "表示难以辨认所见或所听内容。",
        "examples": [
          "I can't quite make out the sign.",
          "I couldn't quite make out what she said."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "difficulty",
          "perception"
        ]
      },
      {
        "id": "B0020-P5",
        "text": "as blind as a bat",
        "meaningZh": "视力非常差。",
        "usageZh": "非正式地形容某人看不清东西。",
        "examples": [
          "Without my glasses, I'm as blind as a bat.",
          "He jokes that he's blind as a bat."
        ],
        "lineRefs": [
          5
        ],
        "tags": [
          "idiom",
          "vision"
        ]
      },
      {
        "id": "B0020-P6",
        "text": "head on over to",
        "meaningZh": "前往……",
        "usageZh": "非正式地让某人去某个地方。",
        "examples": [
          "Head on over to the front desk.",
          "Let's head on over to the restaurant."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "direction",
          "informal"
        ]
      },
      {
        "id": "B0020-P7",
        "text": "I'm getting headaches",
        "meaningZh": "我开始头痛。",
        "usageZh": "描述正在出现的身体症状。",
        "examples": [
          "I'm getting headaches.",
          "I'm getting dizzy after work."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "health"
        ]
      },
      {
        "id": "B0020-P8",
        "text": "far away",
        "meaningZh": "很远的地方。",
        "usageZh": "描述距离较远。",
        "examples": [
          "I can see things far away.",
          "The sign is too far away."
        ],
        "lineRefs": [
          2
        ],
        "tags": [
          "distance"
        ]
      },
      {
        "id": "B0020-P9",
        "text": "read the chart",
        "meaningZh": "读视力表。",
        "usageZh": "体检或眼科检查中要求读表。",
        "examples": [
          "Please read the chart.",
          "Can you read the chart from here?"
        ],
        "lineRefs": [
          3
        ],
        "tags": [
          "health",
          "instruction"
        ]
      },
      {
        "id": "B0020-P10",
        "text": "I think it's",
        "meaningZh": "我觉得它是……",
        "usageZh": "不确定地表达判断。",
        "examples": [
          "I think it's the peace sign.",
          "I think it's near the door."
        ],
        "lineRefs": [
          4
        ],
        "tags": [
          "guess"
        ]
      },
      {
        "id": "B0020-P11",
        "text": "at times",
        "meaningZh": "有时候。",
        "usageZh": "说明某事偶尔发生。",
        "examples": [
          "My vision is blurry at times.",
          "He can be impatient at times."
        ],
        "lineRefs": [
          6
        ],
        "tags": [
          "frequency"
        ]
      },
      {
        "id": "B0020-P12",
        "text": "while I fill out",
        "meaningZh": "在我填写……的时候。",
        "usageZh": "表示同时进行的动作。",
        "examples": [
          "Wait here while I fill out the form.",
          "Pick a seat while I fill out the paperwork."
        ],
        "lineRefs": [
          7
        ],
        "tags": [
          "time",
          "forms"
        ]
      }
    ]
  }
];

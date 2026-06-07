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
          "B0001-P2"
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
        "text": "How soon is soon?"
      },
      {
        "speaker": "A",
        "text": "Twenty minutes?"
      },
      {
        "speaker": "B",
        "text": "You know what? I'll just go grab a burger across the street.",
        "patternIds": [
          "B0001-P6"
        ]
      }
    ],
    "vocabulary": [
      {
        "term": "still working on",
        "type": "Phrase",
        "def": "not yet completed, need more time"
      },
      {
        "term": "would recommend",
        "type": "Verb",
        "def": "suggest"
      },
      {
        "term": "complimentary",
        "type": "Adjective",
        "def": "free"
      },
      {
        "term": "go with",
        "type": "Phrase",
        "def": "to choose, pick"
      },
      {
        "term": "grab",
        "type": "Verb",
        "def": "get quickly"
      },
      {
        "term": "fast food",
        "type": "Phrase",
        "def": "food prepared and served quickly"
      },
      {
        "term": "impatient",
        "type": "Adjective",
        "def": "uncomfortable waiting, wanting to go"
      },
      {
        "term": "fancy",
        "type": "Adjective",
        "def": "nice, expensive, upscale"
      },
      {
        "term": "casual",
        "type": "Adjective",
        "def": "relaxed, not dressy"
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
          "B0002-P3"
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
          "B0002-P6"
        ]
      },
      {
        "speaker": "A",
        "text": "OK, then. Try and get some rest."
      }
    ],
    "vocabulary": [
      {
        "term": "was hoping",
        "type": "phrase",
        "def": "to kindly expect"
      },
      {
        "term": "calling in sick",
        "type": "phrase",
        "def": "report that you will not go to work because you are sick"
      },
      {
        "term": "coming down",
        "type": "phrase",
        "def": "getting, acquiring"
      },
      {
        "term": "quite ill",
        "type": "phrase",
        "def": "very sick"
      },
      {
        "term": "how may I help you?",
        "type": "",
        "def": "Polite ofer to help"
      },
      {
        "term": "make it into",
        "type": "phrase",
        "def": "work go to work"
      },
      {
        "term": "sick day",
        "type": "phrase",
        "def": "day of because you're sick"
      },
      {
        "term": "impolite",
        "type": "Adjective",
        "def": "rude"
      },
      {
        "term": "permission",
        "type": "common noun, singular",
        "def": "allow"
      },
      {
        "term": "symptom",
        "type": "common noun, singular",
        "def": "a sign, indication"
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
        "text": "All right R.O.B.E.R.T.S... Oh, Mr. Roberts we've been expecting you … and here is your keycard to the presidential suite."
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
          "C0003-P5"
        ]
      },
      {
        "speaker": "B",
        "text": "Yeah…Here, this is my confirmation number."
      },
      {
        "speaker": "A",
        "text": "You're right Mr. Roberts, there seems to be a mixup, unfortunately we're overbooked at the moment ."
      },
      {
        "speaker": "B",
        "text": "So …"
      },
      {
        "speaker": "A",
        "text": "Not to worry. We're pleased to offer you a complimentary upgrade.",
        "patternIds": [
          "C0003-P6"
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
        "type": "principle verb, infinitive",
        "def": "register at a hotel or airport"
      },
      {
        "term": "under the name",
        "type": "phrase",
        "def": "name used for the reservation"
      },
      {
        "term": "reservation",
        "type": "common noun, singular",
        "def": "booking"
      },
      {
        "term": "confirmation common noun, singular",
        "type": "",
        "def": "an approval, verification"
      },
      {
        "term": "mix-up common",
        "type": "",
        "def": "confusion"
      },
      {
        "term": "complimentary",
        "type": "phrase",
        "def": "free improvement of"
      },
      {
        "term": "upgrade",
        "type": "",
        "def": "quality"
      },
      {
        "term": "overbooked",
        "type": "Adjective",
        "def": "full"
      },
      {
        "term": "check out",
        "type": "verb",
        "def": "pay and leave a hotel"
      },
      {
        "term": "booking common",
        "type": "",
        "def": "reservation"
      },
      {
        "term": "concierge common",
        "type": "",
        "def": "hotel employee that"
      },
      {
        "term": "noun, singular",
        "type": "",
        "def": "helps guests"
      },
      {
        "term": "deluxe room common",
        "type": "",
        "def": "hotel room, better than"
      },
      {
        "term": "noun, singular",
        "type": "",
        "def": "standard"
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
          "C0004-P2"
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
          "C0004-P5"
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
        "text": "That sounds reasonable... let me see what I can do."
      },
      {
        "speaker": "A",
        "text": "Tony, I'd like to introduce you to your new assistant."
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
        "type": "common noun, plural",
        "def": "money"
      },
      {
        "term": "understaffed",
        "type": "Adjective",
        "def": "not enough people to do the job"
      },
      {
        "term": "the timing is just not right",
        "type": "phrase",
        "def": "it is not now a good time"
      },
      {
        "term": "weight off my shoulders",
        "type": "phrase",
        "def": "remove stress pressure or"
      },
      {
        "term": "give me a hand",
        "type": "phrase",
        "def": "help"
      },
      {
        "term": "that sounds",
        "type": "phrase",
        "def": "is OK"
      },
      {
        "term": "recruit",
        "type": "principle verb, infinitive",
        "def": "hire"
      },
      {
        "term": "overworked",
        "type": "Adjective",
        "def": "working too much"
      },
      {
        "term": "short staffed",
        "type": "Adjective",
        "def": "not enough people to do the job"
      },
      {
        "term": "cut costs",
        "type": "phrase",
        "def": "reduce spending"
      },
      {
        "term": "overstaffed",
        "type": "Adjective",
        "def": "having too many employees"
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
          "C0005-P4"
        ]
      },
      {
        "speaker": "B",
        "text": "Honey... don't..."
      },
      {
        "speaker": "C",
        "text": "Hey man, the end of the line is over there."
      },
      {
        "speaker": "A",
        "text": "Yeah..."
      },
      {
        "speaker": "C",
        "text": "No seriously, I was here first, and you can't cut in line like this.",
        "patternIds": [
          "C0005-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Says who?"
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
        "type": "phrase",
        "def": "many cars not moving on the road"
      },
      {
        "term": "a few hours from now",
        "type": "phrase",
        "def": "soon, in a couple of hours"
      },
      {
        "term": "form a queue",
        "type": "phrase",
        "def": "to get in line"
      },
      {
        "term": "jump the queue",
        "type": "phrase",
        "def": "cut in line ( Br E)"
      },
      {
        "term": "stand in line",
        "type": "phrase",
        "def": "wait in line"
      },
      {
        "term": "line up",
        "type": "phrase",
        "def": "form a line"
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
        "text": "You're sure we're not forgetting anything?"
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
        "text": "But we've only been on the road for ten minutes."
      },
      {
        "speaker": "B",
        "text": "I know, but I forgot to go to the bathroom before we left."
      }
    ],
    "vocabulary": [
      {
        "term": "all ready to go",
        "type": "phrase",
        "def": "prepared, ready to leave"
      },
      {
        "term": "packed",
        "type": "Adjective",
        "def": "full, everything is inside"
      },
      {
        "term": "munchies",
        "type": "common noun, nonvariable",
        "def": "snacks, food"
      },
      {
        "term": "fill up the tank",
        "type": "phrase",
        "def": "put gas in the car"
      },
      {
        "term": "all set",
        "type": "phrase",
        "def": "ready"
      },
      {
        "term": "got all the bases covered",
        "type": "phrase",
        "def": "have everything ready"
      },
      {
        "term": "get going",
        "type": "phrase",
        "def": "start, leave, depart"
      },
      {
        "term": "road trip pit stop",
        "type": "phrase phrase",
        "def": "long car trip quick stop for food or gas"
      },
      {
        "term": "Supplementary",
        "type": "",
        "def": "Vocabulary"
      },
      {
        "term": "trunk",
        "type": "common noun, singular",
        "def": "the luggage area of a car"
      },
      {
        "term": "passenger",
        "type": "common noun, singular",
        "def": "person in a car, not the driver"
      },
      {
        "term": "freeway",
        "type": "common noun, singular",
        "def": "highway"
      },
      {
        "term": "rental car",
        "type": "phrase",
        "def": "a car you rent, a car you pay to borrow"
      },
      {
        "term": "highway toll",
        "type": "phrase",
        "def": "fee paid for using the highway"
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
        "text": "Oh great! This stupid computer froze again! That ' s the third time today! Hey Samuel, can you come take a look at my PC? It ' s acting up again. It must have a virus or something.",
        "patternIds": [
          "C0007-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Just give me a second; I ' ll be right up.",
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
        "text": "But I ' m quite careful when I ' m browsing the internet, I have no idea how I could have picked up a virus."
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
        "text": "Ok. Anything else?"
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
        "text": "Um yeah … Sorry about that."
      }
    ],
    "vocabulary": [
      {
        "term": "freeze",
        "type": "principle verb, present simple",
        "def": "to stop working properly"
      },
      {
        "term": "take a look",
        "type": "phrase",
        "def": "see, revise"
      },
      {
        "term": "act up",
        "type": "principle verb, present simple",
        "def": "not working properly"
      },
      {
        "term": "be right up",
        "type": "phrase",
        "def": "go upstairs soon"
      },
      {
        "term": "pick up",
        "type": "principle verb, present simple",
        "def": "get, acquire"
      },
      {
        "term": "browse",
        "type": "principle verb, present simple",
        "def": "look, search"
      },
      {
        "term": "up to date",
        "type": "phrase",
        "def": "having all the most recent information"
      },
      {
        "term": "Supplementary Vocabulary monitor common noun, sin",
        "type": "Supplementary Vocabulary monitor common noun, sin-",
        "def": "computer screen"
      },
      {
        "term": "computer tech",
        "type": "common noun, singular",
        "def": "person in a company who fixes computers"
      },
      {
        "term": "corrupt file",
        "type": "common noun, singular",
        "def": "damaged or broken computer file that can't be opened"
      },
      {
        "term": "surf the net",
        "type": "phrase",
        "def": "look for information on the internet"
      },
      {
        "term": "web browser common noun, singular",
        "type": "web browser common noun, singular",
        "def": "computer program that allows you to go on the internet"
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
        "text": "What are you doing in this neighbourhood? Do you live around here?"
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
          "C0008-P5"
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
        "text": "Sure, my name is Ana Ferris. Don't worry about it; it happens to me all the time. I'm terrible with names too."
      }
    ],
    "vocabulary": [
      {
        "term": "how's it going",
        "type": "how's it going",
        "def": "phrase how are you"
      },
      {
        "term": "around here",
        "type": "around here",
        "def": "phrase close to here"
      },
      {
        "term": "around corner",
        "type": "the",
        "def": "phrase on the next street"
      },
      {
        "term": "in bit hurry",
        "type": "of a",
        "def": "phrase moving quickly, having no time"
      },
      {
        "term": "contact tails",
        "type": "de-",
        "def": "phrase information to contact i.e. telephone number,"
      },
      {
        "term": "slip my mind",
        "type": "phrase",
        "def": "been forgotten"
      },
      {
        "term": "terrible with",
        "type": "phrase",
        "def": "bad at"
      },
      {
        "term": "Supplementary Vocabulary around there",
        "type": "phrase",
        "def": "close to there"
      },
      {
        "term": "to recognize principle verb, imperative",
        "type": "",
        "def": "to know and remember someone or something you have seen before"
      },
      {
        "term": "acquaintance common noun, singular",
        "type": "",
        "def": "someone you know, but who is not a close friend"
      },
      {
        "term": "in a rush",
        "type": "phrase",
        "def": "move quickly, not have much time"
      },
      {
        "term": "forgetful",
        "type": "Adjective",
        "def": "forgetting things easily"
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
        "text": "Those people in front of us are making so much noise. It ' s so inconsiderate!",
        "patternIds": [
          "C0009-P1"
        ]
      },
      {
        "speaker": "B",
        "text": "Don ' t worry about it; it's not such a big deal.",
        "patternIds": [
          "C0009-P2"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh... I can ' t hear a thing! Excuse me, can you keep it down?",
        "patternIds": [
          "C0009-P3",
          "C0009-P4"
        ]
      },
      {
        "speaker": "C",
        "text": "Sure, sorry 'bout that!"
      },
      {
        "speaker": "A",
        "text": "Someone ' s phone is ringing!"
      },
      {
        "speaker": "B",
        "text": "Honey, I think it ' s your phone. Did you forget to switch it off?",
        "patternIds": [
          "C0009-P5"
        ]
      },
      {
        "speaker": "A",
        "text": "Oh, no! You ' re right. That ' s so embarrassing!"
      },
      {
        "speaker": "C",
        "text": "Do you mind keeping it down? I ' m trying to watch a movie here!",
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
        "def": "not thinking of the feelings of other people; not thoughtful"
      },
      {
        "term": "not such a big",
        "type": "phrase",
        "def": "deal not a big problem"
      },
      {
        "term": "can't hear a thing",
        "type": "",
        "def": "unable to hear"
      },
      {
        "term": "keep it down",
        "type": "phrase",
        "def": "be quiet"
      },
      {
        "term": "switch off",
        "type": "phrase",
        "def": "turn of"
      },
      {
        "term": "do you mind",
        "type": "phrase",
        "def": "could you please"
      },
      {
        "term": "noisy",
        "type": "Adjective",
        "def": "very loud"
      },
      {
        "term": "rude",
        "type": "Adjective",
        "def": "impolite"
      },
      {
        "term": "to disturb",
        "type": "principle verb, infinitive",
        "def": "to interrupt, bother, or upset"
      },
      {
        "term": "to interrupt",
        "type": "principle verb, infinitive",
        "def": "to speak or make noise when someone else is speaking"
      },
      {
        "term": "to whisper",
        "type": "principle verb, infinitive",
        "def": "to speak very softly"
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
          "C0010-P5"
        ]
      },
      {
        "speaker": "C",
        "text": "Um, perhaps, um, a sales promotion. Maybe a two-for-one offer, or something like that!"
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
        "text": "Yes Mr. Swan, we were kind of considering a twofor-one offer to get more competitive.",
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
        "text": "Yeah, exactly. Just what I was thinking! In fact, that's a brilliant idea! I'm glad we thought of that. Very creative."
      }
    ],
    "vocabulary": [
      {
        "term": "concrete solutions",
        "type": "phrase",
        "def": "a real or specific solution to a problem"
      },
      {
        "term": "drive sales",
        "type": "Preposition",
        "def": "increase sales"
      },
      {
        "term": "in the market",
        "type": "phrase",
        "def": "in the industry"
      },
      {
        "term": "to match the competitors",
        "type": "",
        "def": "be the as good as or better than others companies in the same industry"
      },
      {
        "term": "will never fly",
        "type": "phrase",
        "def": "will not work, will not be approved"
      },
      {
        "term": "promotion",
        "type": "phrase",
        "def": "something done to make people aware of a product"
      },
      {
        "term": "be here any minute",
        "type": "",
        "def": "will arrive very soon"
      },
      {
        "term": "to consider principle",
        "type": "",
        "def": "thinking about"
      },
      {
        "term": "brilliant",
        "type": "Adjective",
        "def": "excellent"
      },
      {
        "term": "competitive",
        "type": "Adjective",
        "def": "as good as or better than others of the same type"
      },
      {
        "term": "win sales",
        "type": "phrase",
        "def": "make sales sucessfully"
      },
      {
        "term": "sales strategy",
        "type": "phrase",
        "def": "plans for a company's sales activities"
      },
      {
        "term": "sales cycle",
        "type": "phrase",
        "def": "the process a customer goes though when deciding to buy a product"
      },
      {
        "term": "to outsell",
        "type": "principle verb, infinitive",
        "def": "to sell more than others"
      },
      {
        "term": "customer loyalty",
        "type": "phrase",
        "def": "when a customer buys the same brand over and over"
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
        "text": "Yeah, I know. I met the owner of the house yesterday as he was moving in. His name is Armand."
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
        "text": "Well, yesterday I brought over a housewarming gift, but Armand started acting really weird, and then he practically kicked me out! I tried to, sort of, peek into his house, but everything was so dark inside that I couldn't really get a good look."
      },
      {
        "speaker": "A",
        "text": "Well, you'll never guess what I saw this morning. A delivery truck pulled into his driveway, and it dropped off a long, rectangular box. It almost looked like a coffin!",
        "patternIds": [
          "C0011-P5"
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
          "C0011-P6"
        ]
      }
    ],
    "vocabulary": [
      { "term": "I don't know if you heard", "type": "Phrase", "def": "used to introduce a piece of information or news" },
      { "term": "fill me in", "type": "Phrasal verb", "def": "tell me the details about something" },
      { "term": "a bad feeling", "type": "Phrase", "def": "a sense that something bad may happen" },
      { "term": "weird", "type": "Adjective", "def": "strange or unusual" },
      { "term": "kick out", "type": "Phrasal verb", "def": "force someone to leave a place", "dialogueForms": ["kicked me out"] },
      { "term": "creep me out", "type": "Phrasal verb", "def": "make me feel uncomfortable or frightened" },
      { "term": "you'll never guess", "type": "Phrase", "def": "used to introduce surprising news" },
      { "term": "scare the heck out of me", "type": "Phrase", "def": "frighten me very badly", "dialogueForms": ["scared the heck out of me"] }
    ],
    "supplementaryVocabulary": [
      { "term": "bizarre", "type": "Adjective", "def": "very strange or unusual" },
      { "term": "creepy", "type": "Adjective", "def": "strange or frightening in a way that makes people nervous" },
      { "term": "vampire", "type": "Noun", "def": "a mythical dead person who drinks the blood of living people" },
      { "term": "have you heard", "type": "Phrase", "def": "used to introduce gossip or news" },
      { "term": "guess what", "type": "Phrase", "def": "used to introduce interesting or surprising information" }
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
        "text": "Honey, the house is such a mess! I need you to help me tidy up a bit. My boss and her husband are coming over for dinner and the house needs to be spotless!"
      },
      {
        "speaker": "B",
        "text": "I'm in the middle of something right now. I'll be there in a second."
      },
      {
        "speaker": "A",
        "text": "This can't wait! I need your help now!"
      },
      {
        "speaker": "B",
        "text": "Alright, alright. I'm coming."
      },
      {
        "speaker": "A",
        "text": "Ok, here's a list of chores we need to get done. I'll do the dishes and get all the groceries for tonight. You can sweep and mop the floors. Oh, and the furniture needs to be dusted."
      },
      {
        "speaker": "B",
        "text": "You know what, I have to pick something up at the mall, so why don't you clean the floors and I'll go to the supermarket and get all the groceries."
      },
      {
        "speaker": "A",
        "text": "Sure that's fine. Here is the list of all the things you need to get. Don't forget anything! And can you pick up a bottle of wine on your way home?"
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
        "text": "Just a sec, I'm just gonna vacuum this rug real fast."
      },
      {
        "speaker": "A",
        "text": "Wait! Don't turn it on..."
      }
    ],
    "vocabulary": [
      { "term": "such a mess", "type": "Phrase", "def": "very dirty, untidy, or disorganized" },
      { "term": "tidy up", "type": "Phrasal verb", "def": "put things in their proper places and make an area neat" },
      { "term": "spotless", "type": "Adjective", "def": "perfectly clean" },
      { "term": "in the middle of something", "type": "Phrase", "def": "busy doing something at the moment" },
      { "term": "chores", "type": "Plural noun", "def": "routine tasks, especially jobs around the house" },
      { "term": "groceries", "type": "Plural noun", "def": "food and household supplies bought at a store" }
    ],
    "supplementaryVocabulary": [
      { "term": "spring cleaning", "type": "Phrase", "def": "a careful and thorough cleaning of a home, traditionally done in spring" },
      { "term": "immaculate", "type": "Adjective", "def": "perfectly clean and neat" },
      { "term": "do the laundry", "type": "Phrase", "def": "wash and dry dirty clothes" },
      { "term": "dish detergent", "type": "Noun", "def": "soap used to wash dishes and kitchen utensils" },
      { "term": "trash", "type": "Uncountable noun", "def": "waste material or garbage, especially in American English" },
      { "term": "rubbish", "type": "Uncountable noun", "def": "waste material or garbage, especially in British English" }
    ],
    "commonPatterns": []
  },
  {
    "id": "C0013",
    "title": "Out Of Control Spending",
    "category": "The Office",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "OK, so now the last point on our agenda. Jill, let's go over the profit and loss statement."
      },
      {
        "speaker": "B",
        "text": "Great. Well, the main issue here, as you can see, is that our expenses are through the roof."
      },
      {
        "speaker": "A",
        "text": "Let's see... These numbers are off the charts! What's going on here!"
      },
      {
        "speaker": "B",
        "text": "Well, um, sir, the company expenditures on entertainment and travel are out of control. Look at these bills for example. Just this month we've paid over twenty thousand dollars for hotel charges!"
      },
      {
        "speaker": "A",
        "text": "OK, thank you. I'll look into it."
      },
      {
        "speaker": "B",
        "text": "The list goes on and on. Here, this is a bill for five thousand dollars for spa treatments!"
      },
      {
        "speaker": "A",
        "text": "Thank you; that will be all. I'll take care of it."
      },
      {
        "speaker": "B",
        "text": "Look at this one sir, eight thousand dollars were spent in one night at a place called \"Wild Things\"?!"
      },
      {
        "speaker": "A",
        "text": "OK, I get it! Thank you for your very thorough analysis!"
      }
    ],
    "vocabulary": [
      { "term": "go over", "type": "Phrasal verb", "def": "review or examine something carefully" },
      { "term": "through the roof", "type": "Phrase", "def": "extremely or suddenly high" },
      { "term": "off the charts", "type": "Phrase", "def": "far beyond the usual or expected level" },
      { "term": "expenditures", "type": "Plural noun", "def": "amounts of money spent on something" },
      { "term": "out of control", "type": "Phrase", "def": "no longer being managed or limited effectively" },
      { "term": "look into", "type": "Phrasal verb", "def": "investigate and gather information about something" },
      { "term": "go on and on", "type": "Phrase", "def": "continue for a long time, often longer than expected", "dialogueForms": ["goes on and on"] },
      { "term": "take care of", "type": "Phrasal verb", "def": "deal with or resolve something" }
    ],
    "supplementaryVocabulary": [
      { "term": "revenue", "type": "Uncountable noun", "def": "money received by a business from its activities" },
      { "term": "cash flow", "type": "Noun", "def": "the movement of money into and out of a business" },
      { "term": "the bottom line", "type": "Phrase", "def": "a company's net profit or final financial result" },
      { "term": "finances", "type": "Plural noun", "def": "money and the way it is managed" },
      { "term": "income", "type": "Uncountable noun", "def": "money earned by a person or business" },
      { "term": "assets", "type": "Plural noun", "def": "valuable things owned by a person or company" }
    ],
    "commonPatterns": []
  },
  {
    "id": "B0014",
    "title": "I'm in Debt",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hello, I'm here to see Mr. Corleone."
      },
      {
        "speaker": "B",
        "text": "Right this way, sir."
      },
      {
        "speaker": "C",
        "text": "Charlie! What can I do for you?"
      },
      {
        "speaker": "B",
        "text": "Mr. Corleone, I'm really sorry to trouble you, but I need your help."
      },
      {
        "speaker": "C",
        "text": "Anything for you, Charlie! Your father was like a brother to me."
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
        "text": "Yeah, you know, I've got credit card bills, car payments, I've got to pay my mortgage; and on top of all that, I have to pay my son's college tuition."
      },
      {
        "speaker": "C",
        "text": "So you're asking for a loan."
      },
      {
        "speaker": "B",
        "text": "Well, I just thought maybe you could help me out."
      },
      {
        "speaker": "C",
        "text": "What? At a time like this? I'm broke too, you know! You're not the only one who has been hit by the recession! I lost half my money in the stock market crash! Go on! Get outa here!"
      }
    ],
    "vocabulary": [
      { "term": "trouble", "type": "Verb", "def": "disturb or bother someone" },
      { "term": "recession", "type": "Noun", "def": "a period when a country's economy performs poorly" },
      { "term": "hit me pretty hard", "type": "Phrase", "def": "have a strong negative effect on me" },
      { "term": "debt", "type": "Uncountable noun", "def": "money owed to another person, bank, or company" },
      { "term": "on top of all that", "type": "Phrase", "def": "in addition to everything already mentioned" },
      { "term": "broke", "type": "Adjective", "def": "having no money" }
    ],
    "supplementaryVocabulary": [
      { "term": "borrow", "type": "Verb", "def": "take and use something temporarily with the intention of returning it" },
      { "term": "pay back", "type": "Phrasal verb", "def": "return money that was borrowed" },
      { "term": "a loan", "type": "Noun", "def": "an amount of money borrowed and expected to be repaid" },
      { "term": "take out a loan", "type": "Phrase", "def": "borrow money formally from a bank or lender" },
      { "term": "unemployed", "type": "Adjective", "def": "without a job" },
      { "term": "downturn", "type": "Noun", "def": "a period when economic or business activity becomes worse" }
    ],
    "commonPatterns": []
  },
  {
    "id": "C0015",
    "title": "I'm Sorry, I Love You",
    "category": "Daily Life",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Whoa, whoa, what's going on? Watch out!"
      },
      {
        "speaker": "B",
        "text": "Hey, watch where you're going!"
      },
      {
        "speaker": "A",
        "text": "Oh, no! I'm so sorry! Are you all right?"
      },
      {
        "speaker": "B",
        "text": "Oh... I don't know."
      },
      {
        "speaker": "A",
        "text": "I feel terrible, I really didn't mean to knock you over. My tire just exploded, and I lost control of my bike. Really, it was an accident. Please accept my apologies."
      },
      {
        "speaker": "B",
        "text": "Just let me try to stand up. SONG: Why do birds suddenly appear, every time you are near?"
      },
      {
        "speaker": "A",
        "text": "Are you okay?"
      },
      {
        "speaker": "B",
        "text": "Oh, wait a second, you seem really familiar, I think I know you from somewhere."
      },
      {
        "speaker": "A",
        "text": "Yeah, I think we have met somewhere before. That's right! We met at Aaron's place last weekend! What a coincidence! But anyway, I'm glad to see that you're not too badly hurt, and I should probably get going. I have a nine o'clock meeting."
      },
      {
        "speaker": "B",
        "text": "Ouch! My ankle! I think it's broken! You can't just leave me like this! Are you calling an ambulance?"
      },
      {
        "speaker": "A",
        "text": "Nope, I'm canceling my appointment so that I can stay here with you. SONG: Do you remember when we met? That's the day I knew you were my pet. I wanna tell you how much I love you."
      }
    ],
    "vocabulary": [
      { "term": "feel terrible", "type": "Phrase", "def": "feel very sorry or upset about something" },
      { "term": "mean", "type": "Verb", "def": "intend or plan to do something" },
      { "term": "explode", "type": "Verb", "def": "suddenly burst or break apart violently" },
      { "term": "accident", "type": "Noun", "def": "an event that happens unintentionally" },
      { "term": "familiar", "type": "Adjective", "def": "recognized or known, although perhaps not clearly remembered" },
      { "term": "place", "type": "Noun", "def": "someone's home or house" },
      { "term": "coincidence", "type": "Noun", "def": "an unexpected situation in which related events happen at the same time" },
      { "term": "knock over", "type": "Phrasal verb", "def": "cause someone or something to fall", "dialogueForms": ["knock you over"] }
    ],
    "supplementaryVocabulary": [
      { "term": "regret", "type": "Verb", "def": "feel sorry or sad about something that happened" },
      { "term": "apologetic", "type": "Adjective", "def": "showing that you are sorry" },
      { "term": "feel guilty", "type": "Phrase", "def": "feel responsible for doing something wrong" },
      { "term": "unfamiliar", "type": "Adjective", "def": "not known or recognized" },
      { "term": "love at first sight", "type": "Phrase", "def": "falling in love with someone the first time you see them" }
    ],
    "commonPatterns": []
  },
  {
    "id": "B0016",
    "title": "Turn Left Here!",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hurry up, get in."
      },
      {
        "speaker": "B",
        "text": "I'm in, let's go!"
      },
      {
        "speaker": "A",
        "text": "OK, make a left here... no wait, I meant make a right. Come on, speed up!"
      },
      {
        "speaker": "B",
        "text": "Geez! What's the rush?"
      },
      {
        "speaker": "A",
        "text": "Don't worry about it, just drive. Oh, no, the light is about to change... step on it!"
      },
      {
        "speaker": "B",
        "text": "Are you nuts! I'm not going to run a red light!"
      },
      {
        "speaker": "A",
        "text": "Whatever. Just turn right here... The freeway will be packed at this hour... let's take a side street. Go on! Get out of our way! Move, move!"
      },
      {
        "speaker": "B",
        "text": "What's your problem! Geez. Having a fit is not going to help!"
      },
      {
        "speaker": "A",
        "text": "Here, I know a short cut... just go down here, and we'll cut though Ashburn Heights. Let's go, let's go! Watch out for that lady!"
      },
      {
        "speaker": "B",
        "text": "I'm going as fast as I can!"
      },
      {
        "speaker": "A",
        "text": "Yes! We made it. 5:58, just before the library closes."
      },
      {
        "speaker": "B",
        "text": "You're such a geek!"
      }
    ],
    "vocabulary": [
      { "term": "hurry up", "type": "Phrasal verb", "def": "move or act faster" },
      { "term": "make a left", "type": "Phrase", "def": "turn left" },
      { "term": "step on it", "type": "Phrase", "def": "drive or move much faster" },
      { "term": "nuts", "type": "Adjective", "def": "crazy or unreasonable" },
      { "term": "speed up", "type": "Phrasal verb", "def": "go faster" },
      { "term": "have a fit", "type": "Phrase", "def": "become extremely angry or upset", "dialogueForms": ["having a fit"] },
      { "term": "cut through", "type": "Phrasal verb", "def": "take a shorter route through a place", "dialogueForms": ["cut though"] },
      { "term": "packed", "type": "Adjective", "def": "extremely crowded or full" }
    ],
    "supplementaryVocabulary": [
      { "term": "road rage", "type": "Noun", "def": "extreme anger toward other drivers while driving" },
      { "term": "back street", "type": "Noun", "def": "a small street away from the main roads" },
      { "term": "u-turn", "type": "Noun", "def": "a turn that makes a vehicle face the opposite direction" },
      { "term": "back up", "type": "Phrasal verb", "def": "move a vehicle backward" },
      { "term": "pass", "type": "Verb", "def": "drive past another vehicle" },
      { "term": "park", "type": "Verb", "def": "stop a vehicle and leave it in a place" }
    ],
    "commonPatterns": []
  },
  {
    "id": "B0017",
    "title": "Here Comes the Bride",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "I can't believe that Anthony is finally getting married!"
      },
      {
        "speaker": "B",
        "text": "Yeah well it's about time! He's been living with his parents for 40 years!"
      },
      {
        "speaker": "A",
        "text": "Don't be mean. Look here come the bridesmaids! Their dresses look beautiful!"
      },
      {
        "speaker": "B",
        "text": "Who are those kids walking down the aisle?"
      },
      {
        "speaker": "A",
        "text": "That's the flower girl and the ring bearer. I'm pretty sure they're the groom's niece and nephew. Oh, they look so cute!"
      },
      {
        "speaker": "B",
        "text": "I just hope the priest makes it quick. I'm starving. I hope the food's good at the reception."
      },
      {
        "speaker": "A",
        "text": "That's all you ever think about, food! Oh, I think the bride's coming now! She looks gorgeous. Wait, what's she doing? Where's she going?"
      },
      {
        "speaker": "B",
        "text": "Oh great! Does this mean that the reception is canceled?"
      }
    ],
    "vocabulary": [
      { "term": "married", "type": "Adjective", "def": "joined to another person in marriage" },
      { "term": "it's about time", "type": "Phrase", "def": "used to say something should finally happen after a long wait" },
      { "term": "bridesmaid", "type": "Noun", "def": "a woman who assists the bride at a wedding" },
      { "term": "aisle", "type": "Noun", "def": "a passage between rows of seats" },
      { "term": "flower girl", "type": "Noun", "def": "a young girl who scatters flower petals during a wedding ceremony" },
      { "term": "ring bearer", "type": "Noun", "def": "a child who carries the wedding rings during a ceremony" },
      { "term": "reception", "type": "Noun", "def": "a party held after a wedding ceremony" },
      { "term": "groom", "type": "Noun", "def": "a man who is getting married" },
      { "term": "bride", "type": "Noun", "def": "a woman who is getting married" },
      { "term": "gorgeous", "type": "Adjective", "def": "very beautiful or attractive" }
    ],
    "supplementaryVocabulary": [
      { "term": "groomsman", "type": "Noun", "def": "a man who assists the groom at a wedding" },
      { "term": "maid of honor", "type": "Noun", "def": "the bride's main attendant at a wedding" },
      { "term": "best man", "type": "Noun", "def": "the groom's main attendant at a wedding" },
      { "term": "ushers", "type": "Plural noun", "def": "people who help guests find their seats" },
      { "term": "vows", "type": "Plural noun", "def": "promises that a couple make to each other during a wedding ceremony" }
    ],
    "commonPatterns": []
  },
  {
    "id": "D0018",
    "title": "Protest!",
    "category": "Upper-Intermediate",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "This is Action 5 News reporter Sarah O'Connell reporting live from Washington, D.C. where a protest has broken out. Thousands of angry citizens are protesting against the proposed bailout of the auto manufacturing industry! Sir, sir, Sarah O'Connell, Action 5 News. Can you tell us what's happening?"
      },
      {
        "speaker": "B",
        "text": "Yeah, yeah, we're here because we feel this is an injustice! The financial irresponsibility of big business has to stop! We're here to show the government that we don't like the way that they're spending our tax dollars!"
      },
      {
        "speaker": "A",
        "text": "Sir, but what exactly is making everyone so angry?"
      },
      {
        "speaker": "B",
        "text": "It's an absolute outrage, Sarah, the US government wants to give 25 billion dollars of taxpayers' money to the auto industry. These are companies that have been mismanaged and are now nearly bankrupt."
      },
      {
        "speaker": "A",
        "text": "I see. But, many supporters of the bailout argue that it could help save the jobs of millions of hardworking Americans."
      },
      {
        "speaker": "B",
        "text": "That may be true, and I for one don't want to see anyone lose their job, but how can these CEOs ask for a bailout when they're making millions of dollars? And then, they have the nerve to fly to Washington in private jets! This costs hundreds of thousands of dollars! And they're asking for money! That is just not right!"
      },
      {
        "speaker": "A",
        "text": "Good point. This is Sarah O'Connell reporting live from Washington D.C., back to you, Tom."
      }
    ],
    "vocabulary": [
      { "term": "protest", "type": "Noun", "def": "an event where people gather to publicly express disapproval" },
      { "term": "break out", "type": "Phrasal verb", "def": "start suddenly", "dialogueForms": ["broken out"] },
      { "term": "bailout", "type": "Noun", "def": "financial help given to save a company from serious money problems" },
      { "term": "injustice", "type": "Noun", "def": "an unfair situation or action" },
      { "term": "outrage", "type": "Noun", "def": "an action or situation that causes strong anger because it is morally wrong" },
      { "term": "mismanage", "type": "Verb", "def": "manage something badly" },
      { "term": "have the nerve", "type": "Phrase", "def": "dare to do something considered rude or unreasonable" }
    ],
    "supplementaryVocabulary": [
      { "term": "placard", "type": "Noun", "def": "a sign carried in public, especially during a protest" },
      { "term": "rally", "type": "Noun", "def": "a public meeting held in support of or opposition to something" },
      { "term": "demonstration", "type": "Noun", "def": "an organized public event showing support for or opposition to something" },
      { "term": "demonstrators", "type": "Plural noun", "def": "people who take part in a public protest or demonstration" },
      { "term": "opponent", "type": "Noun", "def": "a person who opposes an idea, action, or person" },
      { "term": "proponent", "type": "Noun", "def": "a person who supports an idea or proposal" }
    ],
    "commonPatterns": []
  },
  {
    "id": "C0019",
    "title": "Christmas Chronicles I",
    "category": "The Weekend",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "I hate working on Christmas Eve! Whoa! Get a load of this guy! Come in central, I think we've got ourselves a situation here."
      },
      {
        "speaker": "B",
        "text": "License and registration please. Have you been drinking tonight, sir?"
      },
      {
        "speaker": "A",
        "text": "I had one or two glasses of eggnog, but nothing else."
      },
      {
        "speaker": "B",
        "text": "Step out of the vehicle, please. Sir, what do you have in the back?"
      },
      {
        "speaker": "A",
        "text": "Just a few Christmas gifts, 'tis the season, after all!"
      },
      {
        "speaker": "B",
        "text": "Don't take that tone with me. Do you have an invoice for these items?"
      },
      {
        "speaker": "A",
        "text": "Umm... no... I make these in my workshop in the North Pole!"
      },
      {
        "speaker": "B",
        "text": "You are under arrest, sir. You have the right to remain silent. You better not pout, you better not cry. Anything you say can and will be used against you. You have the right to an attorney; if you cannot afford one, the state will appoint one for you."
      },
      {
        "speaker": "A",
        "text": "You can't take me to jail! What about my sleigh? It's Christmas Eve! I have presents to deliver! Rudolph! Prancer! Dancer! Get help!"
      }
    ],
    "vocabulary": [
      { "term": "get a load of", "type": "Phrase", "def": "look at or notice something surprising" },
      { "term": "license", "type": "Noun", "def": "an official document giving permission to drive a vehicle" },
      { "term": "eggnog", "type": "Uncountable noun", "def": "a traditional Christmas drink made with eggs, cream, sugar, and often alcohol" },
      { "term": "vehicle", "type": "Noun", "def": "a machine used to transport people or goods, such as a car or truck" },
      { "term": "step out", "type": "Phrasal verb", "def": "leave or come out of a place briefly" },
      { "term": "take that tone", "type": "Phrase", "def": "speak in a particular, usually disrespectful, manner" },
      { "term": "invoice", "type": "Noun", "def": "an official document listing goods or services and the amount owed" },
      { "term": "arrest", "type": "Noun", "def": "the legal act of taking someone into police custody" },
      { "term": "pout", "type": "Verb", "def": "push out your lips to show unhappiness or annoyance" },
      { "term": "sleigh", "type": "Noun", "def": "an open vehicle pulled over snow or ice" }
    ],
    "supplementaryVocabulary": [
      { "term": "handcuffs", "type": "Plural noun", "def": "two linked metal rings used by police to secure a person's wrists" },
      { "term": "prison", "type": "Noun", "def": "a building where criminals are kept as punishment" },
      { "term": "read someone's rights", "type": "Phrase", "def": "tell an arrested person about their legal rights" },
      { "term": "DUI", "type": "Abbreviation", "def": "driving under the influence of alcohol or drugs" },
      { "term": "speeding ticket", "type": "Noun", "def": "a penalty notice issued for driving faster than the legal limit" }
    ],
    "commonPatterns": []
  },
  {
    "id": "B0020",
    "title": "I Can See Clearly Now",
    "category": "Elementary",
    "description": "",
    "dialogue": [
      {
        "speaker": "A",
        "text": "Hello, Arthur. What seems to be the problem?"
      },
      {
        "speaker": "B",
        "text": "Hey doc. Well, I think I might need glasses. I'm getting headaches, and I really struggle to see things that are far away. But I have always had 20/20 vision."
      },
      {
        "speaker": "A",
        "text": "Sounds like you may be far-sighted. OK, then, cover your left eye and read the chart in front of you."
      },
      {
        "speaker": "B",
        "text": "Mmm... X, E, R, 3, a question mark, and I can't quite make out the other symbol but I think it's the peace sign."
      },
      {
        "speaker": "A",
        "text": "Wow, Arthur! You're as blind as a bat!"
      },
      {
        "speaker": "B",
        "text": "Yeah, I know, my vision is really blurry at times."
      },
      {
        "speaker": "A",
        "text": "Ok then, head on over to the other room and pick out some frames while I fill out your prescription."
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
      { "term": "seem to be", "type": "Phrase", "def": "appear to be", "dialogueForms": ["seems to be"] },
      { "term": "struggle", "type": "Verb", "def": "try very hard to do something difficult" },
      { "term": "20/20 vision", "type": "Phrase", "def": "normal, clear eyesight measured at twenty feet" },
      { "term": "make out", "type": "Phrasal verb", "def": "see or understand something with difficulty" },
      { "term": "far-sighted", "type": "Adjective", "def": "able to see distant objects more clearly than nearby ones" },
      { "term": "as blind as a bat", "type": "Phrase", "def": "having very poor eyesight" },
      { "term": "vision", "type": "Noun", "def": "the ability to see" },
      { "term": "blurry", "type": "Adjective", "def": "not clear or sharply focused" },
      { "term": "pick out", "type": "Phrasal verb", "def": "choose something from several options" },
      { "term": "prescription", "type": "Noun", "def": "written instructions from a medical professional for medicine or corrective lenses" }
    ],
    "supplementaryVocabulary": [
      { "term": "check-up", "type": "Noun", "def": "a routine medical examination" },
      { "term": "short-sighted", "type": "Adjective", "def": "unable to see distant objects clearly, especially in British English" },
      { "term": "nearsighted", "type": "Adjective", "def": "unable to see distant objects clearly, especially in American English" },
      { "term": "contacts", "type": "Plural noun", "def": "contact lenses worn directly on the eyes to improve vision" },
      { "term": "optometrist", "type": "Noun", "def": "a healthcare professional who examines eyes and tests vision" },
      { "term": "prescribe", "type": "Verb", "def": "officially recommend a medicine or treatment" },
      { "term": "lenses", "type": "Plural noun", "def": "clear curved pieces of glass or plastic that help improve vision" }
    ],
    "commonPatterns": []
  }
];

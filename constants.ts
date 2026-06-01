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
  }
];

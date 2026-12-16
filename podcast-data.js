const podcastMoments = {
  comingHome: ['silence', 0, 'When Dad came home', 'The episode opens with a contrast: children laugh and talk together, then the mood changes when their father arrives. He remembers how often his attention went to finding faults.'],
  stories: ['silence', 1470, 'The stories he missed', 'The father remembers that his children wanted to laugh with him and exchange stories. Looking back, he sees how often he spent that time correcting them.'],
  tough: ['silence', 1755, 'Who gets to count as a man?', 'The son describes what it was like to have boys measured against an adult ideal of manhood. He remembers how much room there was for correction and how little room there seemed to be for falling short.'],
  silence: ['silence', 2930, 'What a phone call can represent', 'A discussion about adult children who rarely call asks parents to consider what distance might mean to the person who chooses it.'],
  loveControl: ['hurt', 9, 'What he once called love', 'The father says he used to see control as a way of loving his family. He revisits that belief and what it let him overlook.'],
  authority: ['hurt', 734, 'When the system is always right', 'The son describes a household where the father set the rules and signs of frustration were treated as a problem with the child.'],
  homework: ['hurt', 1341, 'Being home and being available', 'The father remembers coming straight home from work. He had thought of homework checks as time spent with the children, then begins to question what the time felt like for them.'],
  requests: ['hurt', 1575, 'When an order could have been a request', 'The son remembers catching his own impulse to give an instruction and considers a way to ask that lets another person answer.'],
  service: ['hurt', 1967, 'Doing an ordinary share of the work', 'The father describes helping with cooking as one way to make care visible in the ordinary work of a household.'],
  intimidation: ['hurt', 3373, 'A conversation without intimidation', 'The father talks about giving up fear and intimidation as ways of handling disagreement. They consider whose concerns get heard when a family talks.'],
  listening: ['healing', 11, 'The moment before the defence', 'The opening contrasts the impulse to point to everything a parent sacrificed with the work of hearing what the child came to say.'],
  gratitude: ['healing', 632, 'Gratitude without a debt', 'The father questions whether raising a child gives a parent a claim on the child’s gratitude. He describes care as a responsibility he took on.'],
  acknowledgement: ['healing', 1144, 'What acknowledgement can sound like', 'The son describes how much it matters when a parent can acknowledge what the child experienced, even if the conversation is messy.'],
  gradual: ['healing', 1261, 'Repair can be gradual', 'Father and son discuss how long-standing hurt may take time to address and why people cannot be pushed into feeling close again.'],
  forgiveness: ['healing', 1556, 'The speakers differ about forgiveness', 'Father and son discuss how forgiveness relates to hurt. Their views and experiences are part of the conversation, and readers may reach different conclusions about contact or repair.'],
  invitation: ['control', 63, 'An opening question about a life together', 'The father asks what his son would honestly say about him if he were writing his eulogy. He makes the question personal by acknowledging his mistakes.'],
  impact: ['control', 103, 'A parent’s best and a child’s experience', 'The son acknowledges the work his father put into raising him and asks whose idea of a good future guided the decisions.'],
  tree: ['control', 249, 'The shape of a tree', 'The son uses a tree he pruned on the farm to ask what happens when care starts to mean shaping someone to fit a plan.'],
  nurture: ['control', 582, 'Care at the right time', 'The son returns to the tree and talks about mulch and tending it at particular stages. He makes room for guidance while asking parents to practise letting go.'],
  heard: ['control', 976, 'What it was like to hear his son', 'The father says hearing his son made him consider whether what he wanted for his children was what they would have chosen for themselves.'],
  picture: ['avoid', 0, 'The future he had already pictured', 'The father remembers deciding in advance what success should look like for his children and using that picture to judge their choices.'],
  money: ['avoid', 299, 'Fear behind the pressure', 'Asked what it was actually like to raise a family, the father speaks about financial strain and the everyday work of making ends meet.'],
  attention: ['avoid', 1149, 'What provision could not replace', 'The father reflects on how much children need recognition, affection and someone who listens to them, alongside what parents provide.'],
  invitationRepair: ['avoid', 895, 'Who makes the first invitation?', 'The father describes parents taking the first step to hear their children. A useful question for readers is how to make that offer easy to decline.'],
  mountain: ['avoid', 1060, 'Going around the mountain', 'They discuss a parent who will not hear the account. The father uses a road around a mountain to think about finding a way forward without winning an argument.'],
  noClosure: ['avoid', 1331, 'When an answer never comes', 'The son considers what it might mean to accept that closure may be unavailable, then decide what contact is possible.'],
  language: ['fear', 59, 'A language that carried a history', 'The father talks about how speaking his mother tongue connects him with his history, and regrets that he did not introduce his son to it earlier.'],
  fear: ['fear', 239, 'The fears he could say out loud', 'The father names fears about his children inheriting his difficulties and what failure might mean for the family. He says those fears guided decisions he once understood as love.'],
  anger: ['fear', 839, 'When anger gets the lead role', 'The son describes anger as the emotion that gets the lead role for him. It is a description of his own learned response.'],
  connection: ['fear', 30, 'The work of staying emotionally close', 'The hosts discuss the repeated ways mothers in their lives expressed care. The son asks what fathers could learn from that work.'],
  comparison: ['fear', 2212, 'The comparisons that stayed', 'The son remembers comparison as a recurring feature of conversations about school. What the parent may have heard as encouragement is remembered by the child as being measured against somebody else.'],
  innerVoice: ['fear', 2626, 'A voice the child keeps hearing', 'They use the image of a voice that stays with a child to talk about the words a parent repeats. The father asks how a family might begin to deal with that legacy.'],
  moved: ['start-over', 86, 'Leaving the city', 'The son describes moving to the village to focus on farming and sustainable living. He asks his father how that looked from the other side.'],
  ladder: ['start-over', 537, 'Whose ladder was he climbing?', 'The son reflects on the familiar route from university to a career and why, after several years in it, he no longer felt it was the life he wanted.'],
  disappointment: ['start-over', 929, 'Disappointment and the time they gained', 'The father remembers his pride in seeing his son on television. He admits how it felt when his son left that work, and describes what ordinary time together on the farm has come to mean.'],
  enough: ['start-over', 2029, 'Noticing what is already there', 'The conversation returns to the value of things a family might overlook while pursuing the next achievement.']
};

const podcastEpisodes = {
  silence: ['The father remembers ordinary evenings that became inspections. His son asks what children learn to keep to themselves when a parent comes home looking for what needs correcting.', ['comingHome', 'stories', 'tough', 'silence']],
  hurt: ['The two revisit how being present at home coexisted with a need to correct and control. They ask what care looks like when family members can speak without fear.', ['loveControl', 'authority', 'homework', 'requests', 'service', 'intimidation']],
  healing: ['The father rethinks the gratitude he expected from his children. The conversation also makes room for disagreement about forgiveness and for repair that takes time.', ['listening', 'gratitude', 'acknowledgement', 'gradual', 'forgiveness']],
  control: ['The father asks for an honest account of what it was like to be his child. The son answers with an image from the farm: a tree can need tending without needing every branch shaped.', ['invitation', 'impact', 'tree', 'nurture', 'heard']],
  avoid: ['The son asks his father about the pressure of providing for a family. They also discuss the difficult case of a parent who is unwilling to hear what the child has to say.', ['picture', 'money', 'invitationRepair', 'mountain', 'attention', 'noClosure']],
  fear: ['They talk about the fears fathers may struggle to name, the emotional work that sustains closeness, and the experience of hearing comparison again and again as a child.', ['language', 'fear', 'anger', 'connection', 'comparison', 'innerVoice']],
  'start-over': ['The son asks his father what it felt like to watch him leave city work for a life on the farm. The father speaks about disappointment and the different kind of relationship he found afterwards.', ['moved', 'ladder', 'disappointment', 'enough']]
};

const podcastTopics = {
  distance: ['The father remembers coming home ready to find what was wrong, when his children had wanted someone to laugh with and tell stories to. That memory gives the question about unanswered phone calls a history. Before asking for more contact, a parent can ask what contact with them used to feel like.', ['stories', 'silence']],
  hurt: ['George talks about thinking he was giving his family time because he came home straight from work. From inside the evening, it often meant another homework check. A useful place to begin is with a specific event and what it cost the person who experienced it.', ['homework', 'impact']],
  healing: ['A turning point in their conversations came when the father stopped treating gratitude as a condition for being heard. Their conversations also show how people can disagree about forgiveness while acknowledging the same hurt.', ['gratitude', 'gradual', 'forgiveness']],
  control: ['On the farm, the son learned what happens when he tries to decide the shape of every branch. The conversation asks what tending might look like for a child who needs care and increasing room to choose.', ['tree', 'nurture']],
  difficult: ['The son asks his father what it was like to provide for a family when money was tight. The exchange works because he asks about this father’s experience and stays long enough to hear an answer. They also consider what to do when someone will not listen.', ['money', 'mountain']],
  understand: ['The son remembers being compared to others repeatedly around school and grades. The comparison stayed with him. The episode gives families a specific place to start: ask what a phrase or comparison has meant over time to the person who heard it.', ['comparison', 'innerVoice']],
  expectations: ['When the son left his city job, his father had to reconsider an idea of success he had invested in and taken pride in. Their account holds room for the disappointment and for what time together on the farm later made possible.', ['moved', 'disappointment']],
  apology: ['The father’s invitation to tell the truth about his parenting makes a useful distinction: someone can take responsibility for asking and listening, while their child chooses what they are prepared to say. The work after that first conversation is still the parent’s.', ['invitation', 'listening']],
  trust: ['The father describes acceptance as something he came to experience over time, seeing his son work on the farm and spending ordinary time with him. For someone trying to rebuild trust, a conversation can be followed by one thing the other person can see happening differently.', ['disappointment', 'gradual']],
  patterns: ['The son calls anger the emotion that gets the lead role for him. The father describes fears that had guided him before he could name them. Both moments give a way into noticing a response before it gets repeated.', ['anger', 'fear']],
  boundaries: ['They use the image of going around a mountain when a parent refuses to engage. In practical terms, you can decide what to share or how long to talk even if the other person never agrees with your account.', ['mountain', 'noClosure']],
  'adult-pushback': ['When the speakers consider a parent who refuses to hear criticism, they leave open the possibility of limited contact. Here, the starting point is a limit you can keep if the familiar argument starts again.', ['noClosure']],
  'adult-contact': ['The conversations distinguish what the son would wish to resolve from what it is realistic to ask of another person. A short call, a period of space, or a change of subject can each be a deliberate choice.', ['silence', 'mountain']],
  'father-listen': ['When his father asks what his son would say about him honestly, the answer includes both appreciation and hurt. Later, he names what he learned from hearing that his idea of the best was not necessarily his son’s.', ['invitation', 'heard']],
  'father-advice': ['In their farming example, a tree still needs water, mulch and attention at certain stages. The son also remembers damage from trying to direct how the tree would turn out. The guide below applies that distinction to a conversation about advice.', ['tree', 'nurture']],
  'mother-space': ['The hosts talk about the ordinary work of maintaining a bond and the father reflects on how a child’s different life can still leave room for closeness. This page applies those observations to a mother’s question about finding a rhythm that both people want.', ['connection', 'disappointment']],
  'mother-mediator': ['The episode on parental hurt considers who should be involved in a disagreement and who gets heard. This page applies that question to a familiar job some family members take on: carrying messages between people who need to make their own choices about contact.', ['intimidation']],
  'couple-argument': ['The son notices how readily anger gets the lead role for him. Partners can use that as a prompt to agree on what each will do when the same argument starts, then come back to the original concern when both are ready.', ['anger', 'intimidation']],
  'couple-family': ['The speakers describe the pressure of providing and the expectations people bring from their families. Partners may have learned very different things about duty. This guide helps make those expectations visible before answering a request together.', ['money', 'gratitude']]
};

const podcastResourceNotes = {
  'parent-reflection': ['Try the father’s opening question on paper first: how might your child tell the story of one ordinary evening? Write what they would have seen before putting your reasons beside it.', 'invitation'],
  'understanding-silence': ['At the end of the film they talk about children who go months without calling. Notice what your mind adds to the length of time between calls, and what you could hear only if the child chose to tell you.', 'silence'],
  'reaching-out': ['When George recognises that the children wanted more stories and fewer corrections, the focus changes from asking for a call to asking what it would feel like to receive one from him.', 'stories'],
  'finding-words': ['George’s invitation to hear an honest account is the starting point here. These example lines are written for the site and leave room for the other person to decline.', 'invitation'],
  'emotional-safety': ['Consider the laughter that quiets when the father arrives. This family scene gives the reading a question to investigate: what can each person say or decline without fear of the response?', 'comingHome'],
  'intention-impact': ['George’s memory of checking homework shows a practical distinction: taking an interest in a task can feel different when nearly every exchange begins with what is wrong.', 'homework'],
  'estrangement': ['The speakers imagine several things a long silence might mean. Their conversation illustrates how an absence looks from inside one family, alongside the research below.', 'silence'],
  'name-the-harm': ['In the opening clip, the father says he had believed control was love. That is his account of intent. Describe the particular words or behaviour before deciding what you need now.', 'loveControl'],
  'own-account': ['The son brings up a recurring comparison rather than trying to prove every memory. Start with one event you would recognise as serious if a friend described it.', 'comparison'],
  'name-the-impact': ['The homework example makes the distinction concrete: a parent remembers helping, the child remembers being checked. Try stating the moment and the effect before explaining the whole history.', 'homework'],
  'readiness': ['Listen for the father’s description of repair as gradual. Before inviting a family meeting, ask whether each person can participate, ask for a pause, or decline.', 'gradual'],
  'small-repair': ['When the father separates gratitude from a debt, he gives a specific behaviour to change: stop bringing up past sacrifices as the price of being listened to now.', 'gratitude'],
  'different-timelines': ['The speakers’ different takes on forgiveness make room for a practical point: people can agree to change how they speak before reaching the same understanding of the past.', 'forgiveness'],
  'guidance-or-control': ['The son describes adding mulch when a tree needs care, then asks what happens if the grower directs every branch. Work through a real decision with that distinction in mind.', 'nurture'],
  'behind-the-urgency': ['The father names fear of repeating the hardship he knew. Separate the hardship you remember from the situation your child is facing today.', 'fear'],
  'guidance-research': ['The episode’s tree image is useful as a question about limits and choices. The linked research below gives the concept of psychological control its more specific meaning.', 'tree'],
  'opening-lines': ['The son asks what his father actually went through rather than asking him to speak for all fathers. Try opening with the one experience you want to understand.', 'money'],
  'prepare-the-talk': ['The father opened one recording with an unusually big question about how his son would remember him. Your own invitation can be much smaller, with time to answer and permission to come back later.', 'invitation'],
  'advice-and-listening': ['The son describes academic comparisons as something that kept surfacing. Consider asking what your family member wants you to hear before supplying your own example of what they could do.', 'comparison'],
  'being-heard': ['When the son finally asks his father how his move felt to him, he names one decision and lets the question stand. Write the one part of your experience you want another person to hear.', 'moved'],
  'chosen-or-inherited': ['The son describes following a familiar career ladder for years. In this exercise, distinguish the reasons you once inherited from the ones you still value.', 'ladder'],
  'small-experiment': ['For the son, the farm was a major change. A small experiment can help you learn about your own direction before making a comparable commitment.', 'moved'],
  'self-directed-choice': ['The father names both disappointment and what he gained in ordinary time with his son. His account gives the research below a concrete question about choice and belonging.', 'disappointment'],
  'meaningful-apology': ['The son describes why an acknowledgement matters even when talking is uncomfortable. Move one step further by naming the action you can apologise for and the change you can make.', 'acknowledgement'],
  'say-sorry': ['When the father hears that his idea of the best was sometimes different from what his child needed, the conversation opens up. Try a sentence that acknowledges impact without adding a defence.', 'heard'],
  'apology-research': ['The father’s invitation to hear the truth can help a listener recognise the difference between asking what happened and offering a repair. The studies below look at how people evaluated the parts of an apology.', 'invitationRepair'],
  'small-commitments': ['Their conversation about gradual repair suggests one useful measure: choose something the other person can notice in a normal week, even if they are not yet ready for a longer conversation.', 'gradual'],
  'two-speeds': ['George talks about accepting his son’s decision and then noticing what their time together on the farm afforded. The original decision and a changing relationship each had their own pace.', 'disappointment'],
  'trust-research': ['The speakers describe the time it takes for familiarity to change. The experiment below addresses a narrower question: what consistent behaviour can show after trust has been broken.', 'gradual'],
  'map-a-pattern': ['When the son names anger as his first response, he gives himself a pattern he can notice. Pick a recent moment and ask what was happening just before your own response.', 'anger'],
  'interrupt-the-pattern': ['The discussion of what it means to hold authority gives you a cue to watch for: treating someone’s frustration as proof that they are the problem.', 'authority'],
  'try-a-replacement': ['The son recalls catching himself giving an order. Rehearse one sentence you can use to make a genuine request, then think about how you will respond if the answer is no.', 'requests'],
  'communicate-a-limit': ['Going around the mountain may mean ending one subject rather than ending all contact. Decide on something you can follow through on if the conversation returns to it.', 'mountain'],
  'boundary-phrases': ['The son considers having cordial contact even without closure. Practise naming what contact is possible without promising a kind of closeness you do not want.', 'noClosure'],
  'guilt-and-limits': ['The distinction between gratitude and debt can help you look at guilt more closely. Which obligation did you actually agree to, and which one had been assumed?', 'gratitude'],
  'keep-a-limit': ['The episode asks what happens when another explanation makes no difference. Plan one action to take at that point instead of putting your whole decision up for debate again.', 'mountain'],
  'respond-to-pushback': ['The son leaves room for cordial contact at a distance. Try language that preserves the choice you have already made without requiring the other person’s approval.', 'noClosure'],
  'choose-contact': ['The late discussion about calls asks us to notice the experience of the person making them. Consider whether the format, frequency or subject of a call makes a difference for you.', 'silence'],
  'ask-for-space': ['When closure is unavailable, leaving someone space can be a decision in its own right. State the amount of contact you can offer now.', 'noClosure'],
  'hear-it-out': ['George says hearing his son made him reconsider his own measure of what was best. Start by repeating one thing your child said before speaking about what you intended.', 'heard'],
  'hear-the-impact': ['The podcast leaves us with two accounts of some of the same years. Practise acknowledging what the other person remembers before asking whether they want to hear your version.', 'impact'],
  'offer-advice-once': ['The son distinguishes tending the tree from forcing its growth. Ask whether your child needs a listening ear, information, or practical help before you start advising.', 'nurture'],
  'offer-options': ['Think of one helpful input you can offer without supervising whether the other person takes it. That is the difference this conversation about guidance puts in view.', 'tree'],
  'agree-on-contact': ['The father remembers the walks and visits made possible by a different routine on the farm. Ask what might work now instead of trying to restore an old form of closeness.', 'disappointment'],
  'ask-what-fits': ['The hosts notice the ordinary work that sustains attachment over time. Asking what fits your child’s current life can become one small part of that work.', 'connection'],
  'step-out': ['The hosts discuss whose business a conflict is and who should be heard. Ask which part of the next request belongs to the people who are actually in conflict.', 'intimidation'],
  'decline-to-carry-it': ['A family member can listen while leaving the next decision with the person who made the request. Check that passing a message would be welcome before getting involved.', 'intimidation'],
  'plan-a-pause': ['In the episode, anger gets the lead role. Use that observation to pick a cue you both recognise and agree on how either person can ask for a pause.', 'anger'],
  'pause-then-return': ['The father questions using intimidation to settle conflict. Agree in advance on a quiet way to pause, so neither person has to raise the stakes to be heard.', 'intimidation'],
  'shared-decision': ['The father names real financial pressure beneath some family decisions. Put actual money, time or caregiving obligations on the table before assuming you agree about duty.', 'money'],
  'answer-family-pressure': ['When the father rethinks gratitude, he separates a relationship from an assumed debt. As partners, agree what you can offer freely before replying for the household.', 'gratitude']
};

const podcastResourceRewrites = {
  'parent-perspective': {
    summary: 'George Chacha remembers coming straight home from work and realises what his children may have experienced in the hours he was there.',
    body: [
      'George Chacha remembers coming straight home after work. Relatives sometimes thought he spent too much of the evening at home. To him, the fact that he went home mattered: he wanted to be present with his children. He remembers helping with homework and sometimes getting into the kitchen. Those were visible ways to show up for a family.',
      'In a later conversation, he stops himself over the phrase “quality time.” A great deal of the time he spent with his children was spent checking work: had they finished it, and had they done it properly? In the episode about children who stop talking to their fathers, he remembers what they wanted in those same evenings. They wanted to laugh, tell stories, and hear stories from him. He sees that he often used the time to find faults.',
      'That puts the two memories together. A father can be proud he went straight home and a child can remember bracing when he arrived. The detail we can learn from is what happened between arriving and going to bed. Who decided what to talk about? What happened when a child had an answer the father did not expect?',
      'George also describes fears he could name more clearly later: that his children might inherit the hardships he had known, or that he would fail them if he did not prepare them well enough. Those fears give his younger self a history. They leave his adult children free to describe what his way of preparing them cost.',
      'If calls are rare now, it may help to think about the conversation your child would expect on the other end. Before sending another message, remember a time when they brought you news you did not approve of. How did you respond? What would make the next conversation feel different for them?'
    ],
    moments: ['homework', 'stories', 'fear']
  },
  'child-perspective': {
    summary: 'The son looks back on comparison, correction and the parts of himself he learned to keep out of family conversations.',
    body: [
      'When the son talks about being compared at school, he explains that he remembers a pattern. It was there when his father came to school and when they spoke about academics at home. A parent might recall the single comparison they meant as encouragement. A child might recall how often the same exchange happened, especially when they had already tried hard.',
      'The father and son later describe the words as a voice that can stay with someone. In their conversation it is a metaphor: the parent’s evaluation can become part of how the adult child talks to himself when deciding whether he deserves to try something. The son brings that history up to show where the response came from.',
      'That history helps explain why more conversation is an ambiguous offer. A call can mean news about the family, a chance to share something good, or another occasion to defend a choice. The son was eventually able to ask his father how it felt to watch him leave his city job. That became possible between these two people. Other adult children may need a different kind of contact or may choose to take space.',
      'If you recognise a piece of this story, consider one practical question: what would you have to be able to say freely for a conversation to feel worthwhile to you? You can decide what you share while you are still working out what contact, if any, you want.'
    ],
    moments: ['comparison', 'innerVoice', 'noClosure']
  },
  'different-timelines': {
    summary: 'The podcast gives an example of care that begins to change before two people agree about forgiveness or the past.',
    body: [
      'The father recalls an impulse to ask why a child is complaining when the parent had it much harder. Later he questions the premise that children owe gratitude for having been raised. That shift takes some work away from the child: they can speak without first proving they appreciate their upbringing.',
      'In the same conversation, the father and son explore forgiveness from different angles. Even when their language sounds close, they are not necessarily describing the same experience. It can help a family ask which changes can start now and which choices belong to another person.',
      'A first change could be as modest as hearing a memory without answering it with a harder memory of your own. The person who brought it up decides whether they want to share more. The person listening can keep practising, even after a quiet conversation.'
    ],
    moments: ['gratitude', 'gradual', 'forgiveness']
  },
  'advice-and-listening': {
    summary: 'School comparisons and plans for success show how a parent’s intended help may land as another demand.',
    body: [
      'In one episode, the son returns to comparisons he remembers from school. In another, the father says he had already painted a picture of success and made decisions intended to get his children there. Together the memories show why a parent giving advice and a child hearing a judgement can both believe they understood the conversation.',
      'For the father, providing a plan was part of taking his responsibilities seriously. For the son, one more plan could sound like a verdict on the person he was becoming. When he asks about leaving the city, he wants his father to tell him what the decision was like to witness. That is a request to hear his father’s experience rather than to receive a plan for his future.',
      'Try asking what kind of response the person wants before providing one. If you are asking to be heard, you can say how much of the story you want to tell now. If you are listening, let the answer shape what you do next.'
    ],
    moments: ['comparison', 'picture', 'moved']
  },
  'two-speeds': {
    summary: 'A father’s idea of his son’s future changed slowly, through time together on the farm.',
    body: [
      'George describes his pride in seeing his son on television. When his son left the job, he felt the loss of a future he had pictured. His account becomes more specific when he talks about the months afterwards: seeing his son work on the farm, visiting, and finding pleasure in ordinary time together.',
      'One person may experience a change of direction as gaining room to breathe. The other may experience it as losing something, then gradually discover another way to stay connected. Neither experience tells us how quickly the relationship should change.',
      'The lesson to borrow is small enough to repeat: give the other person some actual time, without using that time to check whether they are coming back to the future you imagined.'
    ],
    moments: ['disappointment', 'gradual']
  }
};

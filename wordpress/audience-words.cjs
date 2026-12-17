const standAlone = ['Stand Alone · Guide for adult children', 'https://www.standalone.org.uk/guides/adultchildren/', 'Practical support guidance on contact and different outcomes. It cannot decide what is safe or right for a particular family.'];
const parents = ['Stand Alone · Guide for parents', 'https://www.standalone.org.uk/guides/parents/', 'Guidance on reflecting on estrangement and respecting requests for space.'];
const discipline = ['American Academy of Pediatrics · Effective Discipline to Raise Healthy Children', 'https://doi.org/10.1542/peds.2018-3112', 'This policy statement advises developmentally appropriate limits, positive reinforcement and redirection. It advises against corporal punishment, shame and humiliation.'];
const safety = ['World Health Organization · Clinical handbook on intimate partner or sexual violence', 'https://www.who.int/publications/i/item/WHO-RHR-14.26', 'Guidance for health workers on listening, safety and individual support. This handbook cannot assess an individual’s situation from a web page.'];
const apology = ['Lewicki and colleagues · An Exploration of the Structure of Effective Apologies', 'https://ncmr.lps.library.cmu.edu/article/id/264/', 'People rated apologies in hypothetical situations. The studies do not predict forgiveness or reconciliation in families.'];
const autonomy = ['Ryan and Deci · Self-determination theory', 'https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_SDT.pdf', 'The authors examine autonomy, competence and connection. The framework does not resolve anyone’s financial or family obligations.'];
const grief = ['NHS · Grief after bereavement or loss', 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/', 'General information on varied grief responses and routes to support. It cannot tell someone how their grief will change.'];

const guides = {
  'hurt/name-the-harm': {
    title: 'When your parent may never acknowledge what hurt you',
    summary: 'Work out what you hoped to hear and what you can decide while their response remains outside your control.',
    sections: [
      ['What you might have wanted them to say', 'You tell your parent about an incident and the conversation turns into a list of what they paid for. You leave doing two jobs at once. You are trying to remember what happened and wondering whether you have the right to be hurt. Recognising one of those jobs can make the next decision clearer.'],
      ['Name the part you are asking for', 'Write the smallest response you would have found meaningful. It might be “I remember doing that” or “I believe that frightened you.” Acknowledgment takes the experience seriously. An apology accepts responsibility for an action. Changed behaviour is something you can observe afterwards. You can want all three and receive only one.'],
      ['If you want to ask again', 'Consider what happened the last time. If you had room to speak and the dismissal was unusual, you might try one request about one incident. “Before we talk about why you did it, I want you to hear what it was like for me.” Decide in advance what you will do if the subject changes.'],
      ['If the reply keeps making you defend your right to speak', 'Try recording what you know, what you are unsure about, and what you need today. An individual conversation with someone you trust may give you a place to think without putting what you share up for a vote. You can keep a subject private or change what kind of contact is workable while still caring about the relationship.'],
      ['If another attempt has real costs', 'If speaking could bring threats, pressure from relatives, or loss of somewhere to live, decide first what you need to keep safe and who you can speak to privately. If their death has closed off the conversation, give yourself room to grieve both the person and what you hoped might change.'],
    ],
    sources: [standAlone, safety],
  },
  'apology/meaningful-apology': {
    title: 'I think I hurt my child. Where do I begin?',
    summary: 'Move from realising something went wrong to one specific acknowledgment and a change your child can see.',
    sections: [
      ['', 'A child says they stopped telling you about school because every result became an inspection. You remember wanting them to have choices you never had. Your memory can explain why the habit began. Their account tells you what living with it was like.'],
      ['Choose one incident you can own', 'Write the action in words anyone in the room might have recognised. “I read out your marks at dinner after you asked me to stop.” Then write what you understand about its effect. If you are unsure, leave room for correction. Your child can tell you more or decide they have said enough.'],
      ['Decide if they want to hear from you', 'If they asked for space or no contact, work privately on the action you can change. Avoid sending a relative to deliver the apology. If ordinary contact is welcome, ask whether they would like to hear what you have thought about before beginning.'],
      ['Keep the apology close to the harm', '“I read your marks out when you had asked me to stop. I can see why that made it harder to tell me things. I am sorry. From now on I will let you choose what to share and who hears it.” Avoid reopening the debate about your intentions while they are deciding whether to respond.'],
      ['Let the ordinary days show the change', 'Decide what you will do when someone else asks for their news. Practise a reply that respects their privacy. If you slip, name it and correct it promptly. Look for whether you are keeping the commitment, including when your child is quiet.'],
    ],
    sources: [apology, parents],
  },
  'control/guidance-or-control': {
    title: 'How to guide your child without controlling them',
    summary: 'Use the child’s age, the real risk, and who carries the consequences to decide how much to step in.',
    sections: [
      ['', 'A child brings home a poor result. You are afraid they will have fewer choices than you did. There are several things to find out before deciding what happens next. Did they understand the topic? Have they been too tired to study? What help is available to them?'],
      ['With a younger child, show what to do next', 'If toys are flying at another child, stop the throwing and put the toy away until it can be used safely. Say what needs to happen in a few words. Help them rejoin when they can use it safely. The limit is about the action and the harm it can cause.'],
      ['With a school-age child, choose a next step you can try together', 'Ask them to show where the work became confusing. Choose one practice session or check whether a teacher can help. You can require time to work on a shared plan without commenting on their worth or comparing their marks in front of relatives.'],
      ['With a teenager, be clear about the part that is yours to set', 'A late return may affect safety and whether another person has to wait up. Explain the constraint. Agree on how they can get home, when to check in and what happens if plans change. Give the young person a chance to suggest a realistic route.'],
      ['With an adult child, separate your resources from their decision', 'If your daughter wants a career you would never choose, ask whether she wants to talk about the risks. State what money or time you can actually give. Leave the choice of work with her, even when you feel strongly about it.'],
      ['After a difficult moment', 'Check whether the consequence answered the original problem or simply expressed how angry you were. If you humiliated them, you can say so and repair it while still keeping a fair limit. Seek qualified local support when you are repeatedly worried about losing control or keeping someone safe.'],
    ],
    sources: [discipline, ['Brian Barber · Parental psychological control', 'https://pubmed.ncbi.nlm.nih.gov/9071782/', 'Distinguishes restrictions on behaviour from pressure on emotional expression and autonomy. It does not prescribe a response to every household problem.']],
  },
  'healing/different-timelines': {
    title: 'Forgiveness, reconciliation and boundaries',
    summary: 'Separate what happened, what repair would require, and how much access you are willing to offer now.',
    sections: [
      ['', 'A relative says it is time to forgive and then asks whether you will come to dinner. You may find that the word “forgive” has quietly become a request for a visit. You can ask what they mean before deciding what you want to do.'],
      ['Five things that can happen on different timetables', 'Acknowledgment is hearing and taking seriously what happened. An apology is taking responsibility for an action. Behavioural change is what people do afterwards. Forgiveness can have different personal or religious meanings. Reconciliation requires willing participation and enough safety and trust to share a relationship again.'],
      ['If both people want repair', 'Choose one behaviour and an interval short enough to observe it. One person might ask before sharing the other’s news. The other can decide whether another visit feels workable after seeing what happens. They can have different timelines.'],
      ['If another person does not take part', 'Decide what you can offer and what you need to decline. “I can speak with you by phone. I’m not ready to visit.” You may choose to attend a family event while leaving some subjects private. You may also decide that contact is unsafe.'],
      ['If faith is part of the decision', 'Some people find grace or prayer gives them room to grieve. Others feel pressure when a religious obligation is treated as a demand for access. Consider an adviser you trust who can hear the whole situation and respect a safety boundary. You can make different decisions about a spiritual practice and a visit.'],
    ],
    sources: [standAlone, safety],
  },
  'trust/small-commitments': {
    title: 'What happens after the first honest conversation?',
    summary: 'Make a change you can observe, check how it lands, and decide whether to continue, pause, or keep your distance.',
    sections: [
      ['', 'Everyone seemed relieved when the conversation ended. The next week, a private detail is shared again. A useful next step begins with what happened on the ordinary day, even if the conversation itself felt sincere.'],
      ['Agree on something small enough to recognise', 'Write the behaviour, who is responsible, and when it applies. “Ask me before you tell relatives about my job” can be checked. “We should have more respect” leaves each person guessing what the other promised.'],
      ['Create room for a slip to be acknowledged', 'If you share the news anyway, name what you did quickly. Say what you will do about the information already shared and how you will handle the next request. The other person can decide what they feel safe sharing while they observe what happens.'],
      ['If only one person follows through', 'Track the behaviour without chasing agreement. You can keep your side of a promise and change what you share, where you meet, or how long you stay. If a joint review is wanted, ask once. If there is pressure or intimidation, look for advice privately.'],
      ['Choose a review point', 'After an ordinary week or two, ask what was different in practice and what remained hard. You might keep the arrangement, make it smaller, ask for help, or choose more distance. A decision to continue slowly is a possible outcome.'],
    ],
    sources: [standAlone, safety],
  },
  'father-listen/hear-it-out': {
    title: 'How to listen when your child says you hurt them',
    summary: 'Hear the part your child wants you to understand, make room for different memories, and practise one change.',
    sections: [
      ['', 'Your adult child says they stopped bringing friends home because they never knew when you would make a cutting joke. You are already remembering the evenings when everyone was laughing. You can keep that memory and still ask what happened on the evenings they mean.'],
      ['Begin with one thing you heard', '“You said you used to worry I’d bring up your marks in front of your friends. Did I hear you right?” Let the answer change your understanding. If they say that the problem was being laughed at when they asked you to stop, reflect that part back.'],
      ['Give your account a place later', 'If you want to explain that you were working hard or carrying pressure, write it privately or tell someone else who will listen. Ask yourself what the child needs from this exchange. If you remember it differently, try “I remember some details differently. I want to understand what it was like for you.”'],
      ['Pause before you start arguing', '“I want a moment to think so I can keep listening. Would you want to come back to this tomorrow?” Honour their answer. If they leave, let the contact end there. In everyday conversations, make one change that does not depend on their response.'],
    ],
    sources: [parents],
  },
  'expectations/small-experiment': {
    title: 'Helping your family without losing yourself',
    summary: 'Identify what you want to keep offering, what you can sustain, and what you need to protect while you remain financially connected.',
    sections: [
      ['', 'Your family calls because a bill is due, and you know how much it matters. You are also the person everyone calls next month. Helping once and being responsible indefinitely can feel like the same decision when you are asked in a hurry.'],
      ['Write down the arrangement you are already in', 'Separate regular commitments, emergencies, and the help you give because nobody else has agreed to. List the costs in money, time and rest. Note support you rely on as well. A contribution you share a home around may need a different conversation from an extra request.'],
      ['Choose a trial that would teach you something', 'Before changing a standing arrangement, check what could happen to housing, meals or someone’s care. You might agree to one fixed contribution for the next month, propose a rotation of visits, or ask for a day to check what you can afford. The first trial can be small enough to reverse.'],
      ['Make the offer in words you can keep', '“I can cover this amount on the first of the month. I need to check before I take on anything extra.” If a change would expose you to retaliation or loss of support you rely on, make a private plan before making the announcement.'],
      ['Check what you are giving up and choosing', 'Ask whether you can pay your own costs and keep some room for your future. Keep the family responsibilities you actively choose. If other relatives can share the care, ask who can do what rather than assuming everyone has the same money or time.'],
    ],
    sources: [autonomy, safety],
  },
  'mother-mediator/step-out': {
    title: 'When you’re worried about how your children are being treated',
    summary: 'Listen to your child, recognise when a disagreement has become a safety concern, and decide where you can get private support.',
    sections: [
      ['', 'Your child stops speaking when your partner enters the room. Later they ask you whether everyone will be angry if they tell you what happened. You need room to listen and think about what you can safely do.'],
      ['Listen without giving your child the work of solving it', 'Choose somewhere they can speak without being overheard. Let them describe what happened in their own words. You can say “I’m glad you told me. Let’s think about what will help you feel safe now.” Avoid asking them to repeat it in a room with the adult they fear or promising secrecy you cannot keep.'],
      ['If people are free to disagree', 'You can say which conduct you want to change and refuse to carry messages between adults. “I can listen, but I won’t repeat what was told to me in private.” Make space for your own experience. You may be worried, tired, angry, or uncertain about what others expect from you.'],
      ['If you or your child fear retaliation', 'Treat threats, physical harm, intimidation, or monitoring as a safety concern. Consider speaking privately with an appropriate local family violence or child protection service, or a health professional you trust. Use a safe way to contact support and avoid arranging a confrontation. If anyone is in immediate danger, contact local emergency services when you can do so safely.'],
      ['Find support for yourself as well', 'Consider who will hear you without passing the conversation back. Write down what you observed and what would help in the next day. You deserve practical support for what you are carrying yourself.'],
    ],
    sources: [safety, discipline],
  },
  'understand/being-heard': {
    title: 'How to talk to a parent who rarely listens',
    summary: 'Try words for being interrupted, being called ungrateful, or ending an exchange. Choose another way to move forward when talking would cost too much.',
    sections: [
      ['', 'You start telling your father what happened. Before you finish he makes it a conversation about what you owe him. It helps to decide what you need from this exchange. Is it a hearing, a decision you are sharing, or a change you are asking for?'],
      ['Choose a small and realistic opening', 'If it feels safe to do so, ask for time to discuss one incident. Try the examples below. Each phrase gives your parent a chance to respond. It also gives you a clear place to stop if speaking becomes another rehearsal of the same argument.'],
      ['When another conversation is too costly', 'You can keep a private draft, share a decision with fewer details, or speak with someone whose support does not depend on your parent agreeing. If speaking could bring retaliation, threats, or loss of essential support, consider a private plan and qualified local support first.'],
    ],
    scenarios: [
      ['Advice arrives before I’ve finished','You never listen. What is the point?','Could I finish the story before we talk about what to do? Right now I want you to know what happened.'],
      ['They say I’m ungrateful','Everything you did for me means nothing.','I know you gave me a lot. I’m asking you to hear how this one thing affected me.'],
      ['We remember the event differently','You are lying about what happened.','We remember parts of it differently. I want to explain what I still need when we talk today.'],
      ['There’s no room to continue','I’ll explain it again until you agree.','I’m going to stop here. We can return to it another time if we both want to.'],
    ],
    sources: [standAlone, safety],
  },
};

const newPieces = [
  {
    key:'resource:healing/after-a-parent-dies', slug:'after-a-parent-dies', format:'reflection', type:'chacha_resource',
    title:'When a parent dies before you could talk', summary:'Make room for loss, anger, relief and the conversation you wish had been possible.',
    worlds:['healing','hurt','trust'], audiences:['adult','family'],
    sections:[
      ['', 'People may ask whether you and your parent were close. You might find that the truthful answer changes depending on which year you are thinking about. There can be grief for the person, grief for the relationship you hoped to have, and relief that some uncertainty has ended. Those feelings may arrive together.'],
      ['Give the unfinished conversation somewhere to go','An unsent letter can give shape to what you wished to ask or say. You can stop after one line. A private remembrance, an ordinary story told to someone who can hear it, or choosing to leave a subject alone can also be meaningful. You decide who shares that part of your life.'],
      ['When other people tell a different story','At a gathering, another person may remember warmth you rarely felt. You can let them speak for their version and give your own experience room elsewhere. Consider a sentence for the moment, such as “I’m keeping some of this private today.”'],
      ['When more support would help','If grief feels hard to carry or is interfering with ordinary life, consider an individual conversation with a qualified health professional or a bereavement support service. A practitioner can take account of your relationship, the circumstances of the death and what support feels acceptable to you.'],
    ],
    prompts:['What part of the relationship am I grieving today?', 'What sentence did I wish I could say, and who might be able to hear it now?', 'What would I like to keep private, and what support would help this week?'],
    sources:[grief],
  },
  {
    key:'essay:honour-and-boundaries',slug:'honour-and-boundaries',format:'journal',type:'chacha_resource',
    title:'What does it mean to honour a parent?', summary:'An essay on gratitude, truth, and the different meanings of staying close.',
    worlds:['expectations','healing','boundaries'],audiences:['adult','mother','father','family'],
    sections:[
      ['', 'In one family, honour looks like sitting down to eat before anyone asks what the week has cost. In another, it looks like calling from far away because there is only time for a short conversation. Families may use the same word for different kinds of care.'],
      ['', 'The word changes when it appears in a dispute. One person means gratitude for years of labour. Another hears a requirement to agree with the story told about those years. It is possible for gratitude to be sincere and for that story to leave something out. The difficulty begins when showing gratitude requires silence about what a person remembers.'],
      ['', 'Religious language can deepen this question. To some people, honour describes a way of seeing the parent as a whole human being, with needs and failures. Others remember being asked to obey a person who could give an account of everyone else’s conduct but their own. A person may still take the word seriously while wondering what it asks of the more powerful person in the room.'],
      ['', 'Perhaps there are promises a family can keep in more than one way. A person may give practical help and keep certain subjects private. They may remember a parent carefully after death, including episodes that sit uneasily beside the good ones. In each case, care has to live in the same room as the facts.'],
      ['', 'The question can stay open. What would honour mean if everyone’s account deserved a place, including the account that changes how we remember ourselves?'],
    ],
  },
];

module.exports = { guides, newPieces, safety, standAlone, parents, discipline, autonomy, grief };

const worksheetPlans = {
  distance: {
    title: 'Reaching out without pressure',
    intro: 'When most exchanges have turned into corrections, a child may learn to share less. Think about what a conversation with you has felt like and what contact your child could freely choose today.',
    prompts: [
      'Recall one ordinary evening. What did you mean to do, and what might your child remember happening?',
      'What has your child already said about contact? Write down a limit you can respect without asking them to restate it.',
      'If they have welcomed contact, draft a short invitation they can decline. If they have asked for space, write it for yourself and leave it unsent.'
    ],
    line: 'If you ever want to tell me what those evenings felt like, I would like to listen. You do not have to answer.',
    research: 'estrangement'
  },
  hurt: {
    title: 'Name the hurt and what you need now',
    intro: 'A parent can remember being involved while the child remembers being watched. Start with one event, how you experienced it, and what would help now.',
    prompts: [
      'Write what was said or done. Mark anything you are less certain you remember.',
      'What did you do or stop doing afterwards? What would you want a friend to take seriously if they told you the same story?',
      'Choose a next step that feels possible: tell a trusted person, write it privately, or make one specific request if you feel safe doing so.'
    ],
    line: 'When that was brought up in front of everyone, I felt exposed. I want us to discuss personal things in private.',
    research: 'control'
  },
  healing: {
    title: 'Check readiness for a family conversation',
    intro: 'Repair can begin with one ordinary change. Decide what can happen now and what each person can freely agree to talk about.',
    prompts: [
      'What needs to change first: how you speak, how often you meet, or what happens when someone wants to stop?',
      'Who wants to talk, and who has not agreed? How can a person pause or decline without being pressured to explain?',
      'Write one change you can make even if nobody is ready for a larger conversation. When will you start?'
    ],
    line: 'I can stop bringing that up in front of others now. We can talk about the rest if and when you want to.',
    research: 'apology'
  },
  control: {
    title: 'Care without deciding for them',
    intro: 'A young tree needs care, and too much pruning can force its growth. Work out what needs your attention and where your child can make their own decision.',
    prompts: [
      'Name one decision. What is your concrete concern, and which part comes from a hardship or expectation you carry?',
      'What part, if any, is a safety or shared-household responsibility? What can your child decide for themselves?',
      'Write one offer of help that is easy to decline. What will you say if they decide differently?'
    ],
    line: 'I can help you think through the options if you want. What do you already have in mind?',
    research: 'control'
  },
  difficult: {
    title: 'Plan a conversation about one thing',
    intro: 'Start with one specific experience rather than asking someone to explain the whole relationship. Prepare a question that leaves room for their answer.',
    prompts: [
      'What one subject are you bringing up? Write it in a sentence you would be willing for the other person to repeat back.',
      'Choose a time, a manageable length, and what you will do if either of you needs to pause.',
      'Draft a question you genuinely want answered. Leave enough space to hear a different account.'
    ],
    line: 'Could we make some time to talk about the visit? I want to tell you how it felt and hear what it was like for you.',
    research: 'autonomy'
  },
  understand: {
    title: 'Ask for the listening you need',
    intro: 'Repeated comparisons can make a child expect another judgement. Practise telling someone what you want heard and what kind of response would help.',
    prompts: [
      'Pick a moment you usually avoid explaining. What is one detail you want someone to understand?',
      'Decide whether you want listening, help with a decision, or a change in behaviour.',
      'Write an opening line and a stopping line. Decide what part of the story you want to keep private.'
    ],
    line: 'Could you hear me out first? I will tell you if I want help deciding what to do.',
    research: 'autonomy'
  },
  expectations: {
    title: 'Separate your choices from family expectations',
    intro: 'A change of work or place can mean different things to people in the same family. Sort the obligations, expectations and reasons behind one of your own choices.',
    prompts: [
      'Name the choice. Which parts are your family’s hopes, and which commitments have you actually made?',
      'Which reasons would still matter to you if nobody approved of the decision?',
      'Choose a small experiment you can afford. What would you learn before making a bigger decision?'
    ],
    line: 'I understand why you hoped I would stay on that path. Here is what I want to explore, and what I will still take responsibility for.',
    research: 'autonomy'
  },
  apology: {
    title: 'An apology you can follow through on',
    intro: 'Use an action you can name and a change the other person can see. Leave them room to decide whether to respond.',
    prompts: [
      'Start with “I” and an action verb. What did you say or do?',
      'What impact did the person tell you about? If you are unsure, write a sentence that leaves room for correction.',
      'Name a repair you can offer and when you will do it. How will you respect their choice about replying?'
    ],
    line: 'I shared something you told me in confidence. That was wrong. I will ask before sharing anything personal again.',
    research: 'apology'
  },
  trust: {
    title: 'Make one commitment you can keep',
    intro: 'Choose one action the other person can observe, tied to the thing that damaged trust. Think about how you will keep it going on an ordinary day.',
    prompts: [
      'Describe what broke trust in specific terms. What kind of agreement would address it?',
      'Write down one observable action, when you will take it, and how you will remember without being reminded.',
      'What will you say if you cannot keep the agreement? How will you leave room for the other person to decide what to do next?'
    ],
    line: 'Here is what I can commit to this week. If I cannot keep it, I will tell you early rather than leave you guessing.',
    research: 'trust'
  },
  patterns: {
    title: 'Map a family pattern and try one change',
    intro: 'An old response can arrive before you notice the worry beneath it. Track one moment that repeats in your family and choose a response to practise.',
    prompts: [
      'Write the cue, your response, and what happened after it. Use one event you can picture.',
      'What did that response do for you when you first learned it? What does it do in this relationship today?',
      'Choose a phrase or action to practise once. What will you notice afterwards to see whether it helped?'
    ],
    line: 'I can hear myself raising my voice. Could we pause and come back to what you were trying to tell me?',
    research: 'control'
  },
  boundaries: {
    title: 'Name a boundary you can keep',
    intro: 'When a parent refuses to listen, you can decide what to share or how long to stay. Plan for something you can do without winning the argument.',
    prompts: [
      'What specific subject, time or behaviour needs a limit? What matters to you about that limit?',
      'What will you do if the subject comes up again? Choose an action you can take yourself.',
      'Write how you would say it. If stating it could put you at risk, decide who you can talk to individually instead.'
    ],
    line: 'I am keeping that subject private. If it comes up again, I will end the call and we can talk another day.',
    research: 'autonomy'
  },
  'adult-pushback': {
    title: 'When someone asks you to explain your limit again',
    intro: 'Plan for the point when another explanation is unlikely to help. Decide what you can repeat and how you will follow through.',
    prompts: [
      'Write a limit you have already stated. Which words describe what you can actually follow through on?',
      'What is the most likely pushback? Draft one response you can repeat without reopening the decision.',
      'Choose what you will do if the exchange continues, and someone you can turn to for support.'
    ],
    line: 'I understand that you want me to reconsider. My answer is still the same.',
    research: 'autonomy'
  },
  'adult-contact': {
    title: 'Decide what kind of contact fits',
    intro: 'Consider what contact actually feels like, including who starts it, how long it lasts and what gets discussed. Decide what you want to offer now.',
    prompts: [
      'List the contact you currently have: frequency, place, length, and what usually gets discussed.',
      'Which part feels manageable? Choose one form you can try or a period of space you can take.',
      'Set a review date for yourself. What would tell you that your choice is working or that it needs to change?'
    ],
    line: 'I can come for lunch and leave by two. I will not be able to stay for the evening.',
    research: 'estrangement'
  },
  'father-listen': {
    title: 'Listen when your child says you hurt them',
    intro: 'You may remember the event differently. Practise staying with what your child experienced long enough to check that you have heard them.',
    prompts: [
      'What has your child actually told you? Write down their words as closely as you remember them.',
      'Put your own reasons on a separate line. What can you acknowledge before explaining those reasons?',
      'How could you check that you understood, and what could you change even if they choose not to say more?'
    ],
    line: 'What I hear is that you stopped bringing things to me after that. Have I understood you correctly?',
    research: 'apology'
  },
  'father-advice': {
    title: 'Offer advice they can decline',
    intro: 'Treat advice as something your child can accept or decline. Name any shared responsibility separately and let them keep the part of the decision that belongs to them.',
    prompts: [
      'Name the decision and whose job it is to make it. Where, if anywhere, do you have a shared responsibility?',
      'Write what listening, information, and practical help would each look like for this situation.',
      'How will you respond warmly if your child declines the advice or chooses another direction?'
    ],
    line: 'Would you like help thinking through options, or would it be better if I listened today?',
    research: 'autonomy'
  },
  'mother-space': {
    title: 'Agree on a new rhythm for contact',
    intro: 'A familiar routine can stop fitting as your child’s life changes. Ask what kind of contact you can both offer now.',
    prompts: [
      'Choose one routine that has changed. What did it give you, and what might it have been like for your child?',
      'Write one small invitation they can decline, with a clear time or form of contact.',
      'How will you respond if they want more space? Where can you take your worry without making them settle it for you?'
    ],
    line: 'Would a shorter visit work better, or would you like me to leave it for now?',
    research: 'autonomy'
  },
  'mother-mediator': {
    title: 'Step out of the middle',
    intro: 'If someone regularly asks you to carry messages, identify what you are willing to hear and what belongs to the people in conflict.',
    prompts: [
      'Write a recent request made to you. What belonged to you, and what belonged to the people in conflict?',
      'Choose which part you are willing to do. Can you listen without repeating a private account or pressing anyone for a response?',
      'Write the words you will use the next time someone makes the request.'
    ],
    line: 'I can listen to why you are upset. I am not going to pass that message along.',
    research: 'autonomy'
  },
  'couple-argument': {
    title: 'Plan a pause in a recurring argument',
    intro: 'If both partners can safely pause or leave, decide how to stop a recurring argument before it turns personal and how to return to the original issue.',
    prompts: [
      'Pick one recurring issue. What usually signals that the discussion has shifted from the problem to personal criticism?',
      'Agree on words either person can use to pause. If you both want to return, when and where will you do that?',
      'Each name the original issue in a sentence the other person recognises. What is one practical change worth trying?'
    ],
    line: 'I want to come back to the original issue. Could we take a break and try again after dinner?',
    reading: ['The Gottman Institute, Get Back on Track During Conflict', 'https://www.gottman.com/blog/get-back-on-track-during-conflict/']
  },
  'couple-family': {
    title: 'Answer a family request together',
    intro: 'A request from relatives can mean different things to each partner. Talk about its practical cost and its meaning before either of you answers.',
    prompts: [
      'Describe the request. What would saying yes mean for your time, money, care or privacy?',
      'What meanings might each family attach to a yes or a no? Which decisions genuinely affect both partners?',
      'Choose what you can both offer, or a date by which you will reply. Who will communicate it?'
    ],
    line: 'We need to check what we can manage together. We will get back to you tomorrow.',
    research: 'autonomy'
  }
};

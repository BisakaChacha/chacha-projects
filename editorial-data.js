const sources = {
  estrangement: ['Scharp & Thomas (2016), Family “Bonds”: Making Meaning of Parent–Child Relationships in Estrangement Narratives', 'https://doi.org/10.1080/15267431.2015.1111215'],
  values: ['Gilligan, Suitor & Pillemer (2015), Estrangement Between Mothers and Adult Children: The Role of Norms and Values', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4507819/'],
  control: ['Barber (1996), Parental Psychological Control: Revisiting a Neglected Construct', 'https://pubmed.ncbi.nlm.nih.gov/9071782/'],
  autonomy: ['Ryan & Deci (2000), Self-Determination Theory and the Facilitation of Intrinsic Motivation, Social Development, and Well-Being', 'https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_SDT.pdf'],
  apology: ['Lewicki, Polin & Lount (2016), An Exploration of the Structure of Effective Apologies', 'https://ncmr.lps.library.cmu.edu/article/id/264/'],
  trust: ['Schweitzer, Hershey & Bradlow (2006), Promises and Lies: Restoring Violated Trust', 'https://doi.org/10.1016/j.obhdp.2006.05.005']
};

const section = (type, heading, ...resources) => ({ type, heading, resources });
const resource = (id, title, summary, body, details) => ({ id, title, summary, body, ...details });
const video = heading => section('episode', heading);

const editorialWorlds = [
  {
    id: 'distance', question: 'Why don’t my children talk to me?', theme: 'Emotional distance',
    audiences: ['father', 'mother', 'adult'], episode: 'silence',
    intro: [
      'There is a particular kind of loneliness in having children who are still part of your life but no longer seem to let you into theirs.',
      'Perhaps the conversations have become shorter. They rarely call. You find yourself wondering what changed. This space is for exploring what may have happened between you and what understanding might make possible.'
    ],
    entryPoints: [
      ['research', 'I want to understand what happened'],
      ['reflection', 'I want to reflect on my role'],
      ['practical', 'I want to reach out to my child'],
      ['perspective', 'I want to understand their perspective']
    ],
    related: ['apology', 'control', 'trust'],
    closing: 'Understanding takes time. You do not have to resolve everything today.',
    sections: [
      video('A conversation to begin with'),
      section('reflection', 'Looking inward',
        resource('parent-reflection', 'The parent I thought I was', 'Explore the distance between your intentions and your child’s experience.', [
          'You may remember the long hours, the school fees and the choices you made so your child could have more. Your child may remember how difficult it was to disagree with you or how quiet the house became after a mistake. Both can be true.',
          'Choose one ordinary memory. First describe what you were trying to do. On a second pass, describe only what your child could see and hear. If you catch yourself explaining the first version again, return to the details of the second.',
          'A gap between intention and impact can be hard to face. For now, try to stay curious about it. You can acknowledge a painful memory without settling the question of what kind of parent you were.'
        ], { prompts: ['What did I want my child to understand about my choices?', 'When was it hardest for them to tell me they were hurt?', 'What could I acknowledge even if our memories differ?'], takeaway: 'What is one part of your child’s story you are willing to hear in their own words?' }),
        resource('understanding-silence', 'What does their silence bring up in me?', 'Give fear, grief or anger a place before deciding what to do.', [
          'A late reply can quickly become a story about being rejected or forgotten. Try separating the fact you know from the meaning you have supplied. “They haven’t replied since Sunday” leaves more room than “They don’t care about me.”',
          'If the silence brings up grief, write the message you most want to send without sending it. Read it back and underline any line that asks your child to relieve your pain. Find a separate place to take that pain before deciding whether to reach out.'
        ], { prompts: ['What do I know for certain?', 'What do I fear the silence means?', 'Who could listen to me without involving my child?'] })),
      section('perspective', 'Two sides of the same experience',
        resource('parent-perspective', 'The parent’s world', 'A parent can feel grief and confusion when contact changes.', [
          'A parent may have measured care in the things they provided. They may never have been invited to name hurt in their own childhood and may hear a child’s account as a verdict on everything they did.',
          'Grief deserves somewhere to go. It can be brought to a friend, a journal or a support group, so that a possible conversation with the child has room for the child’s experience too.'
        ], { image: 'father.jpg', quote: 'I worked so hard to give them a better life. I don’t understand why I hear from them so rarely.' }),
        resource('child-perspective', 'The adult child’s world', 'Distance may be the only limit an adult child feels able to keep.', [
          'Someone might still miss their family while feeling a sense of relief when the phone stops ringing. If previous attempts to explain ended in arguments about the details, another request to explain can feel exhausting.',
          'One adult child might welcome an invitation to talk. Another might need contact to stop entirely. Their own words, if they choose to share them, tell us more than any example can.'
        ], { image: 'adult.jpg', quote: 'I don’t want to keep losing myself every time I go home.' })),
      section('practical', 'Taking a different step',
        resource('reaching-out', 'Should I reach out to my adult child?', 'Decide whether to send a message, follow through on a change, or give your child space.', [
          'Read the last message or recall the last conversation before writing anything. Your child may have named a behaviour they want to stop, asked for space, or continued to welcome ordinary contact. Those situations call for different decisions.',
          'If they have asked for no contact, treat that as your answer for now. Avoid unannounced visits, gifts that expect a reply, or asking other relatives to speak for you. If you have sent multiple messages without a response, give the conversation room rather than sending another draft immediately.',
          'If contact is welcome, choose what you can offer without needing a reply. Imagine the message being read in the middle of their working day. A specific acknowledgement and a small invitation are easier to take in than a long account of everything you have been feeling.'
        ], { steps: [
          ['Write a sentence about the purpose of reaching out', 'If the aim is to get instant reassurance, discuss that feeling with a trusted friend first. If you have an acknowledgement to make, identify exactly what you are taking responsibility for.'],
          ['Decide what you can change without them', 'You can stop discussing their private life with relatives or stop asking one question they have asked you to drop. Do the change whether you send a message or not.'],
          ['If welcome, use a familiar channel', 'Send a short invitation with no deadline. If you are asking a question, make sure they can decline it without having to explain.'],
          ['Plan for several responses', 'If they reply briefly, match their pace. If they name hurt, reflect what you heard before explaining. If there is no reply or they say no, stop. Take your feelings about that response somewhere else.']
        ], takeaway: 'Respecting a decision to stay apart can itself be an important change.' })),
      section('starter', 'Finding the words',
        resource('finding-words', 'An invitation they can decline', 'Find language for reaching out, hearing hurt or giving space.', [
          'Choose wording that sounds like you. If they have asked for no contact, use the exercise for reflection and leave the message unsent.'
        ], { scenarios: [
          ['Opening the door', 'After everything I’ve done, the least you can do is call.', 'I’ve been thinking about our relationship. There may be things about growing up that I never understood. If you ever want to talk, I’d like to listen. You don’t have to respond.'],
          ['Hearing something painful', 'That never happened the way you remember it.', 'I remember it differently, and I want to understand how it landed for you. Would you like to tell me more, or should we pause?'],
          ['Responding to a request for space', 'I’ll keep trying until you answer.', 'I hear that you want space. I’ll respect that and leave the next contact up to you.']
        ] })),
      section('research', 'Understanding the bigger picture',
        resource('emotional-safety', 'What makes it easier to speak honestly?', 'Read about autonomy and what it may offer as a lens on family conversations.', [
          'Ryan and Deci describe autonomy as being able to act with a sense of choice. That is different from doing everything alone. Someone can choose closeness while still needing to decide what to disclose and when.',
          'One way to apply that distinction is to notice whether a family member can disagree, pause or decline an invitation without worrying that affection will be withdrawn.'
        ], { references: [sources.autonomy], limitation: 'This is a broad motivation framework. It cannot tell you how safe a specific person feels, or why they have stopped speaking.' }),
        resource('intention-impact', 'When care feels like pressure', 'Understand the distinction between guidance and psychological control.', [
          'Barber distinguished limits on behaviour from attempts to control a child’s inner experience or expression. A curfew, for example, can be discussed as a limit. Treating disagreement as proof that a child is ungrateful makes the relationship itself part of the pressure.',
          'Think about what a child loses when they disagree. Is the consequence limited to a particular activity, or do they have to win back approval?'
        ], { references: [sources.control], limitation: 'The research concerns parenting and children’s development. This example is an editorial application, and the framework cannot diagnose a family.' }),
        resource('estrangement', 'Why distance has more than one story', 'What interviews and research on family estrangement can tell us.', [
          'Scharp and Thomas studied how estranged adult children describe family bonds in interviews. Their analysis shows people making sense of both the expectation of family closeness and their own experience of the relationship.',
          'Gilligan and colleagues examined how mothers reported estrangement and differences in values. Reading these studies together is a reminder to ask whose account is included when we hear a story about family distance.'
        ], { references: [sources.estrangement, sources.values], limitation: 'The samples and methods differ. Neither study establishes a universal cause or predicts which relationships can reconnect.' }))
    ]
  },
  {
    id: 'hurt', question: 'Why do my parents hurt me?', theme: 'Pain and recognition',
    audiences: ['adult', 'mother', 'father'], episode: 'hurt',
    intro: ['Hurt can be hard to name when it comes from someone you love. A parent’s care for you and your experience of being hurt can both be real.', 'Begin with one thing that happened. You can take its impact seriously while leaving the question of why it happened open.'],
    related: ['understand', 'boundaries', 'healing'],
    closing: 'You are allowed to name what happened at your own pace.',
    sections: [
      section('practical', 'Name what happened',
        resource('name-the-harm', 'Understanding harm without minimising it', 'Separate the event, its impact and what you need now.', [
          'You may have heard “they were doing their best” before you had a chance to describe what actually happened. Put the explanation aside long enough to name the behaviour and its immediate effect.'
        ], { steps: [['Describe one event', 'Write what was said or done, using the details you remember. You can leave gaps when you are unsure.'], ['Describe its impact', 'Notice what changed afterwards. Perhaps you stopped volunteering information or avoided invitations.'], ['Decide what to do with it', 'You may want to speak to someone you trust first. If bringing it up at home could put you at risk, prioritise safety and support.']] })),
      video('When people we love cause pain'),
      section('reflection', 'Take your own experience seriously',
        resource('own-account', 'What would I tell a friend?', 'Listen to your own account with the generosity you offer someone else.', [
          'Imagine a friend describing the same incident. Notice which part you would take seriously for them but tend to explain away for yourself. Write one sentence you could offer both of you.'
        ], { prompts: ['Which part of my account do I usually soften?', 'What would I want a friend in this situation to hear?', 'What would support look like today?'] })),
      section('starter', 'Speak when you feel ready',
        resource('name-the-impact', 'Naming impact in one sentence', 'Practise describing a specific event and making a request.', [
          'A specific example can give you something concrete to return to if the conversation starts to expand. You can end the conversation if it becomes unsafe.'
        ], { scenarios: [['Public criticism', 'You always want to humiliate me.', 'When my mistakes were brought up at dinner, I felt embarrassed. I’d like us to discuss those things in private.'], ['When they explain their intention', 'You’re making excuses again.', 'I hear that you meant to help. I’d like you to hear what the comment was like for me before we move on.']] }))
    ]
  },
  {
    id: 'healing', question: 'How do we begin healing as a family?', theme: 'Repair',
    audiences: ['adult', 'mother', 'father', 'couple'], episode: 'healing',
    intro: ['Family members may use the word “healing” while imagining different things. One person wants to speak about the past. Another wants family gatherings to feel possible again.', 'Start by asking what each person is willing to take part in. One person can begin changing how they respond even when the rest of the family is undecided.'],
    related: ['apology', 'trust', 'difficult'],
    closing: 'A small change people can keep may matter more than a big conversation nobody is ready for.',
    sections: [
      section('reflection', 'Decide what you are ready for',
        resource('readiness', 'Is our family ready to talk?', 'Look for willingness, room to pause and a clear purpose.', [
          'Remember the last difficult conversation. Could someone ask for a break without being followed or ridiculed? Could one person speak without a family member immediately explaining the whole history?',
          'If those conditions are missing, preparation or individual work may be the next step. If someone declines a family meeting, let the invitation end there.'
        ], { prompts: ['What am I hoping a shared conversation would change?', 'What has each person actually agreed to?', 'How could I respond if someone needs to leave or decline?'] })),
      video('What honesty can open up'),
      section('practical', 'Choose a first change',
        resource('small-repair', 'The first repair you can make', 'Change one repeatable behaviour within your control.', [
          'A repair can be something observable, such as no longer sharing private news without asking. It helps if the person affected can describe what changed without needing to agree to a particular feeling.'
        ], { steps: [['Ask what would help now', 'Invite one concrete request rather than asking the other person to redesign your entire relationship.'], ['Choose an observable change', 'Say what you will do differently and when. Be honest about what you can sustain.'], ['Let them set the pace', 'Make the change whether or not they are ready to talk about reconciliation.']] })),
      section('perspective', 'Different timelines',
        resource('different-timelines', 'Ready to talk, ready to wait', 'Consider how readiness can differ within the same family.', [
          'Someone who has spent a long time preparing to speak may feel relief at the thought of a family conversation. Someone who has only just heard that there is an issue may need time to decide how to participate.',
          'Each person takes responsibility for their behaviour on their own timeline. A family can leave room for that while still setting immediate limits around harmful behaviour.'
        ], { quote: 'I’m ready to change how we handle Sundays. I’m still deciding whether I can talk about what happened last year.' }))
    ]
  },
  {
    id: 'control', question: 'Am I controlling my children too much?', theme: 'Fear and autonomy',
    audiences: ['father', 'mother', 'adult'], episode: 'control',
    intro: ['When you can see a risk your child seems to miss, taking over can feel like the quickest way to protect them. What happens when they have a different idea of what is at stake?', 'A useful place to begin is with one repeat disagreement. Look at which part is about safety or a shared responsibility, and which part is about wanting them to agree with you.'],
    related: ['expectations', 'boundaries', 'distance'],
    closing: 'Try giving your child a little more room to think aloud before offering an answer.',
    sections: [
      video('Where care and control can blur'),
      section('practical', 'Offer guidance with room for choice',
        resource('guidance-or-control', 'Distinguishing guidance from control', 'Work out which part of a decision genuinely belongs to you.', [
          'A young child may need a direct safety limit. An adult child choosing a career usually has the decision to make. For a shared decision about a household or money, name your stake separately from the choice you would personally prefer.'
        ], { steps: [['Name the actual stake', 'Write down the concrete harm or obligation you are worried about.'], ['Say whose decision it is', 'Separate your responsibility from the parts they can decide.'], ['Offer information once', 'Ask if they want your input. If they disagree, respond to the decision without withdrawing affection or treating it as betrayal.']] })),
      section('reflection', 'Look at the fear underneath',
        resource('behind-the-urgency', 'What am I afraid will happen?', 'Examine the story that makes taking over feel urgent.', [
          'Consider the last time you intervened before being asked. Your fear may come from a hardship you know well. Try describing that hardship as your history. Then ask what is different about your child’s situation.'
        ], { prompts: ['What did I imagine would happen if I stayed quiet?', 'What have they already shown they can handle?', 'What support would be easy for them to decline?'] })),
      section('research', 'What does psychological control mean?',
        resource('guidance-research', 'Behaviour limits and emotional pressure', 'A research distinction that can make everyday choices clearer.', [
          'Barber’s research distinguishes regulating behaviour from pressuring children’s thoughts and emotional expression. Think of the difference between agreeing on when to get home and saying a child has betrayed the family because they are unhappy about the rule.',
          'An age-appropriate limit can still allow disagreement. An adult-child relationship calls for its own discussion of obligations, dependence and choice.'
        ], { references: [sources.control], limitation: 'This concept concerns patterns of parenting. It cannot be used to classify someone from a single disagreement.' }))
    ]
  },
  {
    id: 'difficult', question: 'How do I start a difficult conversation?', theme: 'Communication',
    audiences: ['adult', 'father', 'mother', 'couple'], episode: 'avoid',
    intro: ['The first sentence of a difficult conversation can feel as if it has to contain the whole story. It can be much smaller. Name the subject, ask whether now is a good time and leave the other person room to answer.', 'You can prepare an opening and a way to pause before deciding whether to go ahead.'],
    related: ['boundaries', 'healing', 'understand'],
    closing: 'You can stop and continue another day. A pause can be part of the plan.',
    sections: [
      section('starter', 'Find an opening line',
        resource('opening-lines', 'Finding an opening that leaves room to answer', 'Practise asking for time, raising a concern or pausing.', [
          'If questions arrive just as someone is leaving for work or getting the children to bed, even a gentle opening can feel like pressure. Ask for a time you can both set aside.'
        ], { scenarios: [['Ask for a time', 'We need to talk right now.', 'Could we set aside fifteen minutes this weekend to talk about the visit? Today is fine too if you have time.'], ['Bring up a concern', 'You don’t care what I think.', 'When the date changed and I heard about it afterwards, I felt left out. Can we talk about how we choose dates next time?'], ['Pause with a plan', 'Forget it. You never listen.', 'I’m getting upset and I want to hear you properly. Can we take a break and agree when to come back to this?']] })),
      section('practical', 'Prepare the conversation',
        resource('prepare-the-talk', 'Plan a difficult conversation', 'Decide whether to speak now, what to ask for, and what you’ll do if the conversation is shut down.', [
          'Start by writing what you want in a sentence. Being heard about a specific event is a different aim from changing a shared arrangement. If the sentence contains several issues, choose one for this conversation.',
          'Ask what happened the last time you raised something difficult. If there was intimidation, monitoring, or retaliation, or if housing or financial support could be threatened, give yourself time to make a private plan. You can speak to someone you trust or seek individual support without confronting the other person.',
          'Consider your options before choosing a time. A call can be easier to end than a visit. A private draft can help you decide what you feel ready to share. Written contact is only an option if you can live with it being forwarded or kept.'
        ], { steps: [
          ['Choose a small aim and ask for time', 'Ask whether they have a few minutes to discuss the specific subject. Give them room to decline or suggest another time.'],
          ['Prepare one example and one request', 'Describe what happened, how it affected you, and what you are asking for now. End with a real question or a clear request, then leave room for an answer.'],
          ['Prepare for a refusal', 'If they deny the event or change the subject, say once what you came to discuss. If the exchange becomes hurtful or keeps circling, end it in the way you planned.'],
          ['Take stock afterwards', 'Write what actually happened, what you learned, and whether another conversation would help. Ask a trusted person for space to decompress if you need it.']
        ] })),
      video('A conversation about the one you are avoiding')
    ]
  },
  {
    id: 'understand', question: 'Why don’t my parents understand me?', theme: 'Being heard',
    audiences: ['adult', 'father', 'mother'], episode: 'fear',
    intro: ['You may have shared something important and received advice when you wanted someone to hear you. Over time, even a simple question about plans can start to feel like an invitation to defend yourself.', 'It may help to say what kind of response you want before sharing the part you want them to hear.'],
    related: ['expectations', 'hurt', 'difficult'],
    closing: 'Being clear about what you need is worthwhile even when someone struggles to meet it.',
    sections: [
      section('perspective', 'What each person hears',
        resource('advice-and-listening', 'When advice is an attempt to care', 'See how a bid for understanding can be received as a request for solutions.', [
          'A parent who measures care in what they can offer might respond with a plan. Their adult child may then decide that showing uncertainty will lead to instructions they did not ask for.',
          'A useful question on either side is “Do you want me to listen, or help you make a decision?” The answer can change during a conversation.'
        ], { quote: 'I was telling you how I felt. I hadn’t reached the point of asking what I should do.' })),
      section('starter', 'Ask for the kind of listening you need',
        resource('being-heard', 'Express yourself without losing yourself', 'Try naming the help you need and what you prefer to keep private.', [
          'You can try the first sentence with a friend before saying it at home. Think about what you are ready to share and what belongs to you for now.'
        ], { scenarios: [['When advice arrives early', 'Why are you telling me what to do again?', 'Could you hear me out for a few minutes? I’ll tell you if I want help deciding.'], ['When goals differ', 'You’ll never understand the life I want.', 'I know we value different things in this decision. I’d like you to hear what this path means to me.']] })),
      video('Listening across generations')
    ]
  },
  {
    id: 'expectations', question: 'How do I stop living to please my parents?', theme: 'Identity',
    audiences: ['adult', 'father', 'mother'], episode: 'start-over',
    intro: ['What you want and what you were taught to want can be hard to separate. Family hopes may reflect real sacrifice, and choosing differently can feel costly in more ways than one.', 'Start with a decision you can examine or try in small steps. Give your own reasons the same attention you give the expectations you inherited.'],
    related: ['understand', 'boundaries', 'control'],
    closing: 'A choice can reflect both gratitude for your family and the life you want to build.',
    sections: [
      section('reflection', 'Separate expectations from desire',
        resource('chosen-or-inherited', 'Whose reasons am I using?', 'Sort inherited expectations, real obligations and your own preferences.', [
          'Make three columns for a decision you are facing. Put what your family hopes for in the first, the practical responsibilities you have agreed to in the second, and the reasons you would give on your own in the third.',
          'Read the third column without trying to defend it. Which reasons still matter if nobody praises you for the decision? Which borrowed reasons have become values you genuinely want to keep?'
        ], { prompts: ['What did I learn a successful life should look like?', 'Which responsibilities have I agreed to?', 'What would I want to learn about this choice if I could try it without announcing it?'] })),
      video('Disappointing someone you love'),
      section('practical', 'Try a choice on a small scale',
        resource('small-experiment', 'Try one decision that is yours', 'Gather evidence before making a bigger change.', [
          'Choosing your own direction does not require an immediate change to work, study or housing. Rehearse the choice with an experiment that has clear time and money limits.'
        ], { steps: [['Pick a reversible step', 'Take an introductory class, interview someone doing the work or set aside a weekend for a small project.'], ['Protect real commitments', 'Write down what is owed and what your budget can bear. Tell others about changes that affect a commitment to them.'], ['Record what you learn', 'Note what the experience was like, including what you disliked. Use it to decide the next step.']] })),
      section('research', 'Autonomy and belonging',
        resource('self-directed-choice', 'Can a choice be mine and still honour my family?', 'Use a motivation framework to think about choice and connection.', [
          'Ryan and Deci distinguish acting with a sense of choice from acting under pressure. A decision you first heard from a parent can become your own if you have considered it and value it.',
          'The same framework gives relatedness a place alongside autonomy. For this world, that invites two questions at once: “What do I choose?” and “How do I want to stay connected?”'
        ], { references: [sources.autonomy], limitation: 'The framework does not decide how to navigate financial dependence, family obligations or cultural expectations in a particular situation.' }))
    ]
  },
  {
    id: 'apology', question: 'How do I apologise to my child?', theme: 'Accountability',
    audiences: ['father', 'mother', 'adult'],
    intro: ['An apology often begins before you say the words. It starts when you can describe what you did and its possible impact without immediately listing the reasons you did it.', 'Your child gets to decide whether to hear it and what happens after. You get to decide how to take responsibility and what you will change.'],
    related: ['distance', 'trust', 'healing'],
    closing: 'Your behaviour after the apology is part of what you are offering.',
    sections: [
      section('practical', 'Anatomy of a meaningful apology',
        resource('meaningful-apology', 'Take responsibility in plain language', 'Name what you did, offer a repair and accept their response.', [
          'A useful draft starts with a verb you can own: I shouted, I told someone, I mocked, I broke a promise. A correction to your future behaviour can mean more than an expansive promise you cannot keep.'
        ], { steps: [['Name the action', 'Describe the action specifically enough that the person knows what you mean.'], ['Acknowledge the impact', 'If they told you how it affected them, use what they told you. If you are uncertain, leave room for correction.'], ['Offer a repair', 'Ask what would be useful and say what you will change. Do not ask the child to organise the repair for you.'], ['Accept the response', 'They might be angry, quiet or uninterested. Let the apology stand without asking for reassurance.']] })),
      section('starter', 'Practise the words',
        resource('say-sorry', 'An apology without the “but”', 'Try opening an apology and responding to a refusal.', [
          'Read your sentence aloud. If it turns into an account of what the other person did first, bring it back to the action you came to own.'
        ], { scenarios: [['After breaking confidence', 'I’m sorry, but I was only trying to get advice.', 'I shared something you told me in confidence. That was wrong. I won’t tell others about your personal life without asking you.'], ['When they want time', 'I said sorry. What else do you want from me?', 'I understand you may not want to talk now. I’ll give you time, and I’ll still do what I said I would change.']] })),
      section('research', 'What has been studied?',
        resource('apology-research', 'What apology experiments can tell us', 'Consider responsibility and repair in research on how apologies are received.', [
          'In scenario-based studies, Lewicki and colleagues examined how people rated apologies containing different elements. Acknowledging responsibility and offering repair mattered to participants’ assessments.',
          'That provides a useful editing question: can the person hear what responsibility you are taking and what changes after this?'
        ], { references: [sources.apology], limitation: 'Participants evaluated scenarios about trust violations. Ratings do not predict whether a particular child will forgive, feel safe or want contact.' }))
    ]
  },
  {
    id: 'trust', question: 'How can I rebuild trust?', theme: 'Consistency',
    audiences: ['adult', 'father', 'mother', 'couple'],
    intro: ['A person who has been let down may listen to your apology and still look for what happens on an ordinary day afterwards.', 'Try starting with an agreement that is small, clear and acceptable to the person affected. Give them room to decide what they want from the relationship.'],
    related: ['apology', 'healing', 'boundaries'],
    closing: 'Let the other person notice the change without having to reassure you that they have noticed.',
    sections: [
      section('practical', 'Make a commitment you can keep',
        resource('small-commitments', 'Small commitments over time', 'Make one change the other person can observe.', [
          'Pick a promise that addresses the actual breach. Arriving on time will not repair a pattern of passing on private information. Asking permission before sharing something might.'
        ], { steps: [['Agree on one behaviour', 'Check if they want an agreement. Describe what you will do by a date or on a specific occasion.'], ['Keep it without reminders', 'Make it your job to remember. If something gets in the way, tell them early.'], ['Be honest about another miss', 'Name it promptly and adjust the agreement if it was unrealistic.']] })),
      section('perspective', 'Trust at two speeds',
        resource('two-speeds', 'One person sees effort, the other sees a pattern', 'Understand why the same week can feel different to both people.', [
          'Someone who has changed a habit may be aware of the effort it has taken. The person who has been let down can also remember the previous attempts and wait to see whether this change lasts.',
          'Acknowledge how both timeframes might shape the next conversation. Resist using a good week as evidence that the other person owes you closeness.'
        ], { quote: 'I see that you have done what you said this week. I still want to take our time.' })),
      section('research', 'How consistent behaviour was studied',
        resource('trust-research', 'After a promise, what does behaviour show?', 'Read an experiment on rebuilding trust and the further cost of deception.', [
          'In an experimental task, Schweitzer and colleagues studied what happened after participants observed untrustworthy behaviour. Consistent trustworthy actions helped restore trust in some conditions. Deliberate deception made recovery more difficult in that setting.',
          'A careful takeaway is to choose repeatable actions. Promises can give someone information about what to expect; follow-through gives them something they can observe.'
        ], { references: [sources.trust], limitation: 'The study used a laboratory task. It cannot tell a family how many actions repair a rupture, or whether trust should be restored.' }))
    ]
  },
  {
    id: 'patterns', question: 'How do we stop repeating family patterns?', theme: 'Intergenerational learning',
    audiences: ['adult', 'father', 'mother', 'couple'],
    intro: ['Sometimes a sentence leaves your mouth and you hear someone from your childhood in it. The moment gives you a chance to notice what that response once did for you and what it does now.', 'Pick one small moment that repeats. A pattern is easier to study when you can name what happens just before it and just after.'],
    related: ['control', 'healing', 'difficult'],
    closing: 'Start with a response you can practise in one ordinary moment.',
    sections: [
      section('reflection', 'Map one inherited pattern',
        resource('map-a-pattern', 'The pattern, one moment at a time', 'Trace a familiar response from its trigger to what it leaves behind.', [
          'Remember a single event, such as someone leaving the room when voices rose. Write down the trigger, your response and the result in that moment. Add a fourth note about what the same response did in the home you grew up in.',
          'You can appreciate that a habit helped you get through something and still choose a response that fits your life today.'
        ], { prompts: ['What happened just before the usual response?', 'What did that response protect me from in the past?', 'What happens to other people when I use it now?', 'What could I try once next time?'] })),
      section('starter', 'Talk about the pattern as it happens',
        resource('interrupt-the-pattern', 'Ask for a different way through', 'Name a shared pattern and offer a small change in the moment.', [
          'Talk about what you see yourself doing before describing what everyone else does. An invitation to pause can keep the discussion on one moment.'
        ], { scenarios: [['When voices rise', 'You sound just like your father.', 'I’m raising my voice and I’m losing track of what you’re saying. Can we pause and come back after dinner?'], ['When silence follows conflict', 'Fine, I’ll just pretend everything is normal too.', 'We usually stop talking after this kind of argument. I’d like to check in tomorrow, if you’re willing.']] })),
      section('practical', 'Rehearse a replacement response',
        resource('try-a-replacement', 'Change one move in the sequence', 'Practise a response to a familiar cue before it happens again.', [
          'Choose a manageable moment such as a family member asking an intrusive question. Know in advance what you will say, how you will say it and where you can pause.'
        ], { steps: [['Pick the cue', 'Use an observable signal such as interrupting or being interrupted.'], ['Choose a short response', 'Try “I’d like to finish that thought” or ask for a pause. Practise at an ordinary pace.'], ['Review it afterwards', 'Notice what changed, even if you remembered the plan only after the event. Decide what to try next time.']] }))
    ]
  },
  {
    id: 'boundaries', question: 'How do I set healthy boundaries?', theme: 'Personal agency',
    audiences: ['adult', 'father', 'mother', 'couple'],
    intro: ['A boundary can describe what you will do if a conversation, visit or request crosses a limit. You can choose a boundary even when someone else wishes you had made a different choice.', 'Start with one situation that comes up often and an action you can realistically take.'],
    related: ['hurt', 'expectations', 'trust'],
    closing: 'Pick a limit you can act on and practise stating it in a sentence you would actually use.',
    sections: [
      section('practical', 'Identify and communicate a limit',
        resource('communicate-a-limit', 'A boundary you can actually keep', 'Connect an everyday limit to an action within your control.', [
          'Consider the difference between “You must never ask me about money” and “I’m keeping money matters private. If we come back to that subject, I’m going to end the call.” The second gives you a decision to make if the question comes up.'
        ], { steps: [['Identify the situation', 'Find one repeated moment where you need time, privacy or space.'], ['Choose your response', 'Decide what you can do without needing the other person to cooperate.'], ['Say it and follow through', 'If it is safe, state it simply. If the response could put you at risk, plan for safety with someone you trust before raising it.']] })),
      section('starter', 'Put the limit into words',
        resource('boundary-phrases', 'Phrases for calls, visits and private topics', 'Try practical language for common situations.', [
          'Adapt the examples to your situation and to what you can follow through on. You can repeat a boundary without providing a new explanation each time.'
        ], { scenarios: [['Late phone calls', 'You have no respect for my time.', 'I’m switching my phone off after nine. I’ll get back to you the next day.'], ['Unannounced visits', 'You can’t just show up whenever you feel like it.', 'Please check with me before visiting. If we haven’t agreed on a time, I may be unable to see you.'], ['Private information', 'Stop telling everybody my business.', 'I’m keeping this private. Please don’t pass it on. I’ll tell others myself if I decide to.']] })),
      section('reflection', 'Make space for discomfort',
        resource('guilt-and-limits', 'When a reasonable limit feels unkind', 'Notice the difference between feeling guilty and breaking a commitment.', [
          'After setting a new limit, you might feel uneasy because the old routine was familiar. Write down the actual commitment you made and what you are doing to honour it. Then notice whose preference you were treating as an obligation.'
        ], { prompts: ['What did I agree to, and what was assumed?', 'How can I communicate the change clearly?', 'Who can support me if following through is difficult?'] }))
    ]
  }
];

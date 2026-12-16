const perspectives = [
  {
    id: 'adult', title: 'Adult child', question: 'Find your voice with your parents.',
    intro: 'Explore being heard, making choices your parents may not understand, and deciding what kind of contact you want.',
    firstStep: ['adult-pushback', 'keep-a-limit'],
    groups: [
      ['Feeling heard', ['understand', 'hurt', 'difficult']],
      ['Making your own choices', ['expectations', 'boundaries', 'adult-pushback']],
      ['Deciding how close to be', ['adult-contact', 'trust', 'patterns']]
    ]
  },
  {
    id: 'father', title: 'Father', question: 'Reconnect with your child.',
    intro: 'Begin with what has changed between you and your child. Explore how to listen, offer guidance and take responsibility for your part.',
    firstStep: ['father-listen', 'hear-it-out'],
    groups: [
      ['Reconnecting with my child', ['distance', 'father-listen']],
      ['Guiding without taking over', ['control', 'father-advice']],
      ['Repairing after hurt', ['apology', 'trust', 'healing', 'patterns']]
    ]
  },
  {
    id: 'mother', title: 'Mother', question: 'Stay close as your role changes.',
    intro: 'Explore ways to stay connected as your child grows more independent, and how to respond if they need space or tell you about hurt.',
    firstStep: ['mother-space', 'agree-on-contact'],
    groups: [
      ['Closeness and independence', ['mother-space', 'distance', 'control']],
      ['Sharing the work of connection', ['mother-mediator', 'difficult']],
      ['Listening and making repairs', ['apology', 'trust', 'healing', 'patterns']]
    ]
  },
  {
    id: 'couple', title: 'Couple', question: 'Handle recurring tensions together.',
    intro: 'Start with a moment you keep getting stuck in, whether it is a repeated argument, family pressure or rebuilding trust.',
    firstStep: ['couple-argument', 'plan-a-pause'],
    groups: [
      ['Conflict and repair', ['couple-argument', 'difficult', 'trust']],
      ['Family expectations', ['couple-family', 'patterns', 'boundaries']],
      ['Making changes together', ['healing']]
    ]
  }
];

function audienceWorld(id, question, theme, intro, related, practical, starter) {
  return {
    id, question, theme, intro, related,
    sections: [
      section('practical', 'A first step you can take', resource(...practical)),
      section('starter', 'Words to try', resource(...starter))
    ]
  };
}

const audienceWorlds = [
  audienceWorld('adult-pushback', 'How do I hold a boundary when my parents push back?', 'Holding a boundary',
    ['You may have already said what you need. The difficult moment comes when someone calls the boundary selfish, asks for another explanation or makes the same request again. Decide in advance what you can do when that happens.'],
    ['boundaries', 'expectations', 'adult-contact'],
    ['keep-a-limit', 'Keep one limit you have already set', 'Practise one response to a familiar pressure point.', [
      'Think of one limit you have stated before. If calls about money become an argument, for instance, you can decide to stop discussing that subject and end the call if it comes up again.'
    ], {steps: [
      ['Say it once', 'Use a sentence you could repeat without adding a new explanation. Acknowledge disappointment if you want to.'],
      ['Follow through', 'If the pressure continues, do what you said you would do. You can contact them later about something else if that is what you want.'],
      ['Review the limit', 'Ask whether the action was realistic and what support would make it easier next time.']
    ]}],
    ['respond-to-pushback', 'Respond when they ask you to explain again', 'Choose a short line you can repeat.', [
      'Keep the focus on the decision you have made. You can end an exchange that is becoming hurtful.'
    ], {scenarios: [['Asked to reconsider', 'How many times do I have to explain this?', 'I know you want me to change my mind. My answer is still no.'], ['A private topic comes up again', 'You never listen to me.', 'I’m keeping that private. I’m going to end this call now, and we can talk another day.']]}]),
  audienceWorld('adult-contact', 'How much contact with my parents feels right for me?', 'Choosing contact',
    ['You can miss your parents and still notice that certain kinds of contact leave you worn out. Think about frequency, setting, subjects and whether you can leave when you want to.'],
    ['adult-pushback', 'hurt', 'trust'],
    ['choose-contact', 'Try a form of contact you can choose', 'Decide what kind of contact you are willing to try.', [
      'If some contact feels welcome, choose something small and reversible. If you need space, there is no requirement to try a visit or call.'
    ], {steps: [['Notice the pattern', 'Which forms of contact feel manageable, and which repeatedly bring up the same problem?'], ['Choose your terms', 'If you want contact, name a format and a duration, such as a short call on Sunday.'], ['Check how it went', 'Notice whether your terms were respected and give yourself time to decide whether you want to repeat it.']]}],
    ['ask-for-space', 'Ask for space or a shorter visit', 'Say what is available at the moment.', [
      'You can communicate a clear limit without promising when you will change it.'
    ], {scenarios: [['A long visit is too much', 'You always expect too much from me.', 'I can come for lunch this Sunday and leave by two.'], ['You need space', 'I don’t know when I’ll be able to deal with you.', 'I’m taking some space. I’ll reach out if and when I’m ready.']]}]),
  audienceWorld('father-listen', 'How can I listen when my child tells me I hurt them?', 'Listening to my child',
    ['You may remember working hard to provide for your child and still hear that some of your choices hurt them. Give their account a few minutes before you explain your own.'],
    ['distance', 'apology', 'trust'],
    ['hear-it-out', 'Listen long enough to understand', 'A short exercise for hearing a painful account without interrupting.', [
      'Think of one thing your child has tried to tell you. What words did they use for what happened? Start with their words even if you remember it differently.'
    ], {steps: [['Reflect one detail', 'Say back what you heard without adding your defence. Ask if you understood it correctly.'], ['Invite a correction', 'Let them add to the account, tell you what you missed or end the conversation.'], ['Take one thing seriously', 'If something clearly needs to change, name what it is and follow through. You can think through the rest on your own.']]}],
    ['hear-the-impact', 'Stay in the conversation when memories differ', 'Try a response that makes room for what your child remembers.', [
      'Leave time after your sentence. An invitation to speak works only if the person has room to answer.'
    ], {scenarios: [['When you remember it differently', 'That never happened like that.', 'I remember parts of it differently. What I’m hearing is that it felt hard to tell me when you were struggling. Have I got that right?'], ['When you need a pause', 'I can’t talk to you when you’re like this.', 'I want to listen and I’m getting defensive. Could I take a moment, and would you be willing to continue later?']]}]),
  audienceWorld('father-advice', 'How do I offer advice without taking over?', 'Giving advice',
    ['When your child asks to talk, find out what kind of help they want. They might be looking for information, a practical favour or a chance to think aloud.'],
    ['control', 'father-listen', 'patterns'],
    ['offer-advice-once', 'Ask before stepping in', 'Give your child room to use, adapt or decline your advice.', [
      'If the decision belongs to your adult child, separate your willingness to help from whether they follow your suggestion.'
    ], {steps: [['Ask what would help', 'Offer listening or brainstorming and let them choose.'], ['Keep advice brief', 'Offer one option if they want it. Ask what fits their circumstances.'], ['Respect their decision', 'Give them the same warmth when they choose differently.']]}],
    ['offer-options', 'Ask whether advice is welcome', 'Open the door to help without directing the answer.', [
      'Say what help you can actually give. Be clear if a shared obligation limits your options.'
    ], {scenarios: [['They tell you about a setback', 'Here’s exactly what you need to do.', 'Would it help to talk through options, or would you rather I listened today?']]}]),
  audienceWorld('mother-space', 'How do I stay close when my child wants more space?', 'Closeness and space',
    ['As children grow, the routines that held a relationship together can change. A shorter call or less frequent visit may leave both of you more room for the kind of contact you each want.'],
    ['distance', 'control', 'mother-mediator'],
    ['agree-on-contact', 'Offer a way to stay in touch that they can decline', 'Ask what kind of contact fits them now.', [
      'Look at one routine you have been trying to keep. It might be Sunday lunch, a daily check-in or an expectation of a quick reply. Consider what that routine means to you before asking what it is like for them.'
    ], {steps: [['Make a small offer', 'Suggest a time or format they can decline or counter.'], ['Agree on what happens next', 'If they want space, ask whether they want to be the one who reaches out next.'], ['Give the agreement room', 'Avoid checking in through another relative. Find somewhere else to take your worry about the change.']]}],
    ['ask-what-fits', 'Talk about a new rhythm for staying in touch', 'Ask for their preference without asking them to reassure you.', [
      'A quieter routine can still leave room for meaningful contact, if both people want it.'
    ], {scenarios: [['When a weekly visit is too much', 'I suppose you don’t have time for me anymore.', 'Sunday lunch seems hard to fit in lately. Would a shorter visit another time work better, or would you like me to leave it for now?']]}]),
  audienceWorld('mother-mediator', 'How do I stop being the go-between in family conflicts?', 'Stepping out of the middle',
    ['You may be the person everyone calls after an argument. Listening can be a way to care. Carrying everyone’s messages or ensuring they reconcile can leave you responsible for choices you cannot make.'],
    ['mother-space', 'patterns', 'difficult'],
    ['step-out', 'Hand back a conversation that belongs to someone else', 'Choose one task you will stop taking on.', [
      'Start with a concrete request, such as being asked to explain a sibling’s absence or pass along another parent’s anger. Decide what you are happy to hear and where you need the request to end.'
    ], {steps: [['Name the task', 'Identify what you are being asked to carry: an invitation, an accusation or pressure to reply.'], ['Decline that part', 'You can offer to listen while asking them to speak for themselves, if direct contact is welcome.'], ['Protect privacy', 'Avoid reporting what the other person told you privately or pushing them to respond.']]}],
    ['decline-to-carry-it', 'Say you will listen without passing on the message', 'Make clear which part you are willing to do.', [
      'Check whether someone has asked for space before suggesting direct contact.'
    ], {scenarios: [['Asked to relay a complaint', 'Leave me out of your drama.', 'I can hear why you’re frustrated. I’m not going to pass that message on.']]}]),
  audienceWorld('couple-argument', 'How do we stop having the same argument?', 'Recurring conflict',
    ['You might start by disagreeing about chores and end up arguing about who cares more. Trace the moment when the conversation shifts, then agree on one move either of you can try.'],
    ['difficult', 'trust', 'couple-family'],
    ['plan-a-pause', 'Agree on a pause before the next argument', 'Draw up a simple way to pause and come back.', [
      'Think of an ordinary disagreement that both of you are willing to revisit. Notice the signals that tell you the subject has changed from the practical problem to scoring points.'
    ], {steps: [['Pick the signal together', 'Agree on a plain sentence either of you can use when the exchange gets heated.'], ['Give the pause an endpoint', 'If you both want to continue, agree on a realistic time to try again. Use the pause to settle rather than rehearse your case.'], ['Restart on one issue', 'Name the original practical problem and spend a few minutes hearing the other person’s account before proposing a change.']]}],
    ['pause-then-return', 'Ask for a pause and offer a time to return', 'Try wording that leaves a clear route back.', [
      'This exercise assumes you can both decline or leave a conversation freely. If trying it would put you at risk, seek individual support instead.'
    ], {scenarios: [['When voices rise', 'You’re impossible. I’m done.', 'I want to come back to the chores. I’m too worked up to hear you well right now. Could we take a break and try after dinner?']]}]),
  audienceWorld('couple-family', 'How do we handle pressure from our families as a couple?', 'Extended family pressure',
    ['A visit, a request for money or a holiday plan can carry different meanings for each partner. Get clear about what you each value and what affects both of you before agreeing on a reply.'],
    ['couple-argument', 'boundaries', 'patterns'],
    ['shared-decision', 'Agree what you can offer before replying', 'Make a shared decision about one family request.', [
      'Pick a real request and describe its effect on time, money or privacy. Each partner can explain what saying yes or no might mean to their relatives.'
    ], {steps: [['Check what is shared', 'Identify what needs agreement because it affects both of you.'], ['Offer something you can keep', 'Choose a time, amount or commitment you can both support. Taking time to decide is also an option.'], ['Choose who will reply', 'Agree on words you can both stand behind without blaming one partner for the decision.']]}],
    ['answer-family-pressure', 'Respond to a family request together', 'Ask for time or communicate the agreement plainly.', [
      'Agree what you are comfortable sharing with relatives before explaining your decision.'
    ], {scenarios: [['Asked for an answer today', 'My partner won’t let me say yes.', 'I need to check what we can manage. I’ll get back to you tomorrow.'], ['You can offer part of what was requested', 'You’ll have to settle for this.', 'We can come for lunch on Sunday. We aren’t able to stay the night.']]}])
];

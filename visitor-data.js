const editorialSources = {
  estrangedParents: ['Stand Alone · Guide for estranged parents', 'https://www.standalone.org.uk/guides/parents/', 'Practical guidance on listening, weighing whether to make contact, and respecting different accounts.'],
  estrangedAdults: ['Stand Alone · Guide for estranged adult children', 'https://www.standalone.org.uk/guides/adultchildren/', 'A support guide that makes room for relief, grief, and a choice about continuing contact.'],
  reasons: ['Carr and colleagues · Giving Voice to the Silence of Family Estrangement', 'https://doi.org/10.1080/15267431.2015.1013106', 'Parents and adult children in this study gave different explanations. They were not interviewed as matched pairs, so the study cannot tell us what happened in an individual family.'],
  autonomy: ['Ryan and Deci · Self-determination theory', 'https://selfdeterminationtheory.org/SDT/documents/2000_RyanDeci_SDT.pdf', 'A research framework for choice, competence and connection. It does not tell you which family obligations to accept.'],
  control: ['Barber · Parental psychological control', 'https://pubmed.ncbi.nlm.nih.gov/9071782/', 'A research distinction between guiding behaviour and trying to control how a child feels or expresses themselves.'],
  repair: ['Lewicki and colleagues · An Exploration of the Structure of Effective Apologies', 'https://ncmr.lps.library.cmu.edu/article/id/264/', 'The studies examined how people rated apologies in hypothetical scenarios. They do not establish that a family member will forgive or resume contact.'],
  pause: ['The Gottman Institute · Flooding and Conflict Avoidance', 'https://www.gottman.com/blog/flooding-and-conflict-avoidance/', 'Practitioner guidance on pausing a heated discussion and agreeing on a way to return. Use only when both people are free to pause or leave.'],
  safety: ['World Health Organization · Clinical handbook on intimate partner or sexual violence', 'https://www.who.int/publications/i/item/WHO-RHR-14.26', 'A reference for professionals on listening, safety and support. It is not a joint communication exercise.']
};

const visitorJourneys = {
  distance: {
    opening: 'When calls get shorter or stop altogether, it can be hard to tell whether to reach out again or step back. Begin with what your adult child has actually said or shown you about contact.',
    choices: [
      ['We still talk, but it feels strained', 'Change one part of the next ordinary conversation. If they mention a difficult day, ask what it was like and listen to the answer before asking whether they want help. Give them the experience of telling you something without having to defend it.'],
      ['They’ve told me what hurt them', 'Start with the thing they named. “You told me I kept bringing up your job after you asked me to stop. I’m sorry. I’ll leave it alone unless you bring it up.” Make the change even if they do not reply.'],
      ['They’ve asked for space, or my messages go unanswered', 'If they asked for no contact, respect it. Leave the note unsent, including on birthdays, and do not ask a relative to deliver it. If several messages have gone unanswered, pause before sending another and take your worry to someone else.']
    ],
    why: [
      'A parent may remember making sure the homework was done. Their child may remember waiting for the one evening when they could tell a story without being corrected. Both are details of the same household. The question for the next conversation is what happened often enough for the child to expect it again.',
      'Research finds that parents and adult children can give different explanations for estrangement. Silence can follow repeated hurt, a clash over values, or an event that changed contact. You cannot tell from the silence alone. If your child has already explained their experience, begin there rather than searching for a more comfortable reason.'
    ],
    next: [['Prepare a low-pressure invitation', 'distance/reaching-out'], ['Consider what calls have felt like from their side', 'distance/child-perspective']],
    sources: ['reasons', 'estrangedParents']
  },
  hurt: {
    opening: 'You may be trying to understand a parent’s behaviour while still living with its effects. Start with what happened and what you need in the present.',
    choices: [
      ['I keep wondering whether it was serious', 'Write a concrete account: what happened, who was there, and what changed for you afterwards. Keep anything you are unsure about in a separate column. You can use the account privately or take it to someone you trust.'],
      ['I’m considering saying something', 'Choose one recent example and one realistic request. If raising it could bring retaliation, intimidation, or a threat to housing or support, make a private plan for support before deciding about contact.']
    ],
    why: ['Understanding a parent’s motives may add context. A specific account of the impact gives you information you can use now, including when the parent remembers the same event differently.'],
    next: [['Name the impact and make a specific request', 'hurt/name-the-impact'], ['Work through the account privately', 'hurt/own-account']]
  },
  healing: {
    opening: 'People in the same family may be willing to change at different speeds. Find one repair you can make before asking everyone to discuss the past.',
    choices: [
      ['Someone has named a change they need', 'Start there. If they ask you to stop sharing their news, ask before you share it, even when a relative expects an update. Let them see the change at their own pace.'],
      ['We are considering a family conversation', 'Ask each person privately whether they want to take part and what would help them pause or leave. A person who declines can still be affected by the changes you agree to make.']
    ],
    why: ['A conversation about forgiveness may be too large to start with. A smaller repair allows people to see a difference in real behaviour while making their own choices about closeness.'],
    next: [['Check whether a shared conversation is workable', 'healing/readiness'], ['Choose one repair you can begin', 'healing/small-repair']]
  },
  control: {
    opening: 'Pick one decision you keep returning to. It is easier to distinguish a reasonable limit from pressure when you can say who carries the consequences.',
    choices: [
      ['There is a safety or shared-household issue', 'Say what the constraint is and offer age-appropriate choices within it. If the issue is getting home safely, talk about the way home and what to do if plans change.'],
      ['It is my adult child’s decision', 'Ask if they want information, a listening ear, or practical help. Tell them what you can genuinely offer and let them decline it. If your money or time is affected, state your own limit separately.']
    ],
    why: ['Research on psychological control distinguishes limits on behaviour from pressure on a child’s feelings or expression. A child can be unhappy about a reasonable limit. Look at what happens to the relationship when they say so.'],
    next: [['Work through the decision', 'control/guidance-or-control'], ['Look at the fear that makes it urgent', 'control/behind-the-urgency']],
    sources: ['control']
  },
  difficult: {
    opening: 'Before you open a difficult subject, choose what you want the conversation to make possible. Being heard, asking for a change, and seeking agreement call for different openings.',
    choices: [
      ['I can raise it safely and they’re open to a conversation', 'Name one incident and one aim. Ask whether they have time. Start with a short example, then leave room to hear what they remember.'],
      ['I’m too upset to say what I mean', 'Draft three sentences: what happened, what it meant to you, and what you want now. Read them back tomorrow or rehearse with someone you trust. The draft can stay private.'],
      ['Speaking up could put me at risk', 'Put confrontation aside. Consider an individual conversation with a trusted person or a local support service, using a method that is safe for you.']
    ],
    why: ['A manageable conversation leaves both people free to decline, pause, or come back later. You can prepare your own words and choices even when the other person never agrees to talk.'],
    next: [['Prepare your opening and a stopping point', 'difficult/prepare-the-talk'], ['Find wording that fits your aim', 'difficult/opening-lines']],
    sources: ['estrangedAdults', 'safety']
  },
  understand: {
    opening: 'Before you share something you care about, decide what you want the listener to do with it.',
    choices: [
      ['They offer advice before I’m ready', 'Try one request at the beginning: “Could you listen for a minute before we talk about what I should do?” If they start advising anyway, restate the request once.'],
      ['They turn my choices into comparisons', 'Name one phrase you would like them to stop using. If that request keeps getting dismissed, decide which parts of your life you still want to share with them.']
    ],
    why: ['Advice can be an attempt to help. If advice arrives first every time, it can leave the speaker feeling that the experience they came to share was barely heard.'],
    next: [['Practise asking for the listening you need', 'understand/being-heard'], ['See how advice sounds from the other side', 'understand/advice-and-listening']]
  },
  expectations: {
    opening: 'Write down the choice in front of you, the commitments you have actually made, and whose approval you are worried about losing.',
    choices: [
      ['My choice affects money, housing or care', 'Put amounts, dates, and responsibilities on paper. Agree what you can afford or honour before you decide when to tell people about the rest.'],
      ['I’m unsure whether I want the change', 'Gather evidence outside the family conversation. Talk to someone doing the work or try a small version of the change. Notice what feels satisfying on an ordinary day.']
    ],
    why: ['Choosing a different path can be part of staying connected as an adult. A framework from self-determination research treats choice and connection as separate needs, which helps you ask how much space each has in an actual decision.'],
    next: [['Try one decision of your own on a small scale', 'expectations/small-experiment'], ['Sort your reasons from inherited expectations', 'expectations/chosen-or-inherited']],
    sources: ['autonomy']
  },
  apology: {
    opening: 'Choose one thing you did and one change you are prepared to make. Give your child room to decide whether to hear the apology or reply.',
    choices: [
      ['I know what I did', 'Use the action itself. “I told someone what you asked me to keep private. I’m sorry. I’ll ask before sharing anything about you again.” Do the repair even if they do not respond.'],
      ['I’m unsure how it affected them', 'Name what you know without filling in their feelings. If they are willing to talk, ask what you missed. If they have asked for no contact, work on the change without sending the apology.']
    ],
    why: ['In scenario-based studies, acknowledging responsibility and offering repair helped how an apology was received. A real family relationship has a history the studies cannot account for. The person who was hurt decides the next step.'],
    next: [['Write an apology you can follow through on', 'apology/meaningful-apology'], ['Practise saying sorry without adding a defence', 'apology/say-sorry']],
    sources: ['repair']
  },
  trust: {
    opening: 'Look at what was broken and choose a small agreement tied to that specific concern.',
    choices: [
      ['I broke a promise', 'Offer one change that can be verified in normal life. If you kept someone waiting, agree how you will let them know when your plans change, and do it without reminders.'],
      ['Someone is asking me to trust them again', 'Decide what you would need to see before increasing contact, sharing information, or relying on them. You can recognise an improvement and keep your current limit.']
    ],
    why: ['A promise tells someone what you intend. A pattern of behaviour gives them evidence about what they can expect when nobody is discussing the relationship.'],
    next: [['Choose a commitment you can keep', 'trust/small-commitments'], ['Read about the different pace of trust', 'trust/two-speeds']]
  },
  patterns: {
    opening: 'Choose a repeating moment you can describe closely. Look for the few seconds when the exchange usually changes direction.',
    choices: [
      ['I hear myself giving an order', 'Practise turning a small instruction into a real question. Decide what you will do if the other person says no. Their ability to answer changes the exchange.'],
      ['I notice the pattern only afterwards', 'Write the cue, the action you took, and what happened next. Put a reminder near the place where the pattern starts so you have something to try next time.']
    ],
    why: ['A response you copied or learned for good reasons may still be familiar after circumstances change. One observable action gives you a way to practise without deciding which generation is to blame.'],
    next: [['Map one incident from start to finish', 'patterns/map-a-pattern'], ['Practise a replacement response', 'patterns/try-a-replacement']]
  },
  boundaries: {
    opening: 'Choose an action you can take if a limit is crossed. Consider whether you can take it safely and what support you might need.',
    choices: [
      ['It is safe to state the limit', 'Name the subject and what you will do. “I’m keeping money matters private. If we return to that, I’ll end the call.” Choose an action you can carry out without agreement.'],
      ['I’m worried about the response', 'Consider who can help you think it through privately. You can change when or where you have contact, or put the conversation aside while you arrange support.']
    ],
    why: ['A clear limit lets you focus on your own decision. Another person may continue to disagree with it. You can plan how to act without persuading them first.'],
    next: [['Connect the limit to an action', 'boundaries/communicate-a-limit'], ['Find words for calls, visits and private topics', 'boundaries/boundary-phrases']],
    sources: ['estrangedAdults']
  },
  'adult-pushback': {
    opening: 'Decide in advance what you will do the second time you are asked to explain the same limit.',
    choices: [
      ['They ask for more reasons', 'Use one short sentence and leave the decision closed. If helpful, acknowledge their disappointment without returning to the reasons you already gave.'],
      ['They keep pushing after I repeat it', 'Follow through on the action you chose, if it is safe. Think about where you will go, whom you can call, or when you will end the exchange.']
    ],
    why: ['Another explanation can make the discussion sound open to negotiation. A repeated limit is often easier to understand when the action you take is predictable.'],
    next: [['Rehearse keeping one limit', 'adult-pushback/keep-a-limit'], ['Try wording for the second time they ask', 'adult-pushback/respond-to-pushback']]
  },
  'adult-contact': {
    opening: 'Make a decision about the next call or visit first. The amount and shape of future contact can stay open.',
    choices: [
      ['I want some contact', 'Change one variable: the length, place, frequency, or subject. For example, try a walk instead of a family meal. Afterwards, notice whether the limit was respected and what the contact cost you.'],
      ['I need space', 'Decide whether you want to say that you will be the one to reach out, or whether saying anything could invite pressure. Make a plan for practical dependencies such as collecting belongings.']
    ],
    why: ['Relief and grief can coexist. Neither feeling settles how much contact you will want later. You can make a decision for now and revisit it privately.'],
    next: [['Choose a form of contact you can review', 'adult-contact/choose-contact'], ['Find wording for a shorter visit or time apart', 'adult-contact/ask-for-space']],
    sources: ['estrangedAdults']
  },
  'father-listen': {
    opening: 'When your child names hurt, hear enough to reflect what they meant before telling them what you remember.',
    choices: [
      ['They’ve said something I didn’t expect', 'Pick out one detail and check it. “When I asked about grades every night, you stopped telling me about the rest of your day. Have I understood that?” Let them finish correcting you.'],
      ['I can feel myself getting defensive', 'Say what is happening and ask for a pause without walking out as punishment. Use the time to think about what you heard and what you can change even if they do not want to continue.']
    ],
    why: ['Taking responsibility for part of an experience does not require you to settle every disputed detail. Acknowledging what has been said can help you decide what to do next.'],
    next: [['Practise hearing an account to the end', 'father-listen/hear-it-out'], ['Find words when your memories differ', 'father-listen/hear-the-impact']],
    sources: ['estrangedParents']
  },
  'father-advice': {
    opening: 'Find out what your child is asking for before you answer. An adult child may want sympathy, an idea, or help they can turn down.',
    choices: [
      ['They have told me about a setback', 'Ask whether they want you to listen or think through options. If they want ideas, offer one and ask how it fits what they already know.'],
      ['I’m worried because it affects us both', 'Name the piece that affects you directly, such as a shared bill. State what you can commit. Leave the rest of their decision with them.']
    ],
    why: ['Advice is easier to receive when the person can use it, change it, or leave it. Watch how you respond after they choose something you would not have chosen.'],
    next: [['Ask before stepping in', 'father-advice/offer-advice-once'], ['Practise offering options', 'father-advice/offer-options']]
  },
  'mother-space': {
    opening: 'Choose one routine that has changed. Ask what kind of contact fits now, and give your child a real way to say no.',
    choices: [
      ['Our old routine is getting harder to keep', 'Offer a smaller change, such as a shorter visit or a call on a different day. Ask whether they would prefer to suggest the next time.'],
      ['They’ve asked me to stop reaching out for now', 'Respect the request, including through other relatives. Make a separate plan for who you can turn to when you miss the contact or worry about what it means.']
    ],
    why: ['A routine can have meant closeness to one person and obligation to the other. Being able to talk about the routine gives both adults something concrete to adjust.'],
    next: [['Agree on a new rhythm for staying in touch', 'mother-space/agree-on-contact'], ['Say what you are offering without asking for reassurance', 'mother-space/ask-what-fits']]
  },
  'mother-mediator': {
    opening: 'Identify the task inside the request. You may be able to listen without delivering a complaint or persuading someone to reply.',
    choices: [
      ['Someone asks me to pass on a message', 'Offer the help you actually want to give: “I can listen. I’m going to leave it to you to decide what to say.” Check whether direct contact is welcome before suggesting it.'],
      ['I’m already carrying private information', 'Decide which information is yours to share. If you have been asked to keep it private, avoid using it to manage somebody else’s reaction.']
    ],
    why: ['The person everyone calls can start to feel responsible for the outcome of conflicts they did not create. Giving one decision back makes it possible to keep the part of the relationship you value.'],
    next: [['Step out of one part of the conflict', 'mother-mediator/step-out'], ['Practise declining to carry a complaint', 'mother-mediator/decline-to-carry-it']]
  },
  'couple-argument': {
    opening: 'Pick the moment when a familiar disagreement turns into a fight about who cares more. If both partners can freely leave or pause, agree on a way back to the original issue.',
    choices: [
      ['We can both ask to pause', 'Agree on words either of you can use and a time to check whether you both want to return. When you do, each describe the original problem in one sentence before proposing a change.'],
      ['Pausing or leaving feels unsafe', 'Set the joint exercise aside. Consider individual support from someone you can speak with safely.']
    ],
    why: ['Clinical education on conflict describes how a planned pause can give partners time to settle. It only helps when people have a genuine choice about stopping and returning.'],
    next: [['Plan a pause together', 'couple-argument/plan-a-pause'], ['Practise asking for a break', 'couple-argument/pause-then-return']],
    sources: ['pause', 'safety']
  },
  'couple-family': {
    opening: 'Before answering a request from relatives, ask what it means to each of you and what saying yes would actually cost the household.',
    choices: [
      ['We need time to decide', 'Give a reply date rather than saying yes on the spot. Separately write what you can offer in time, money or care, then compare your answers.'],
      ['We agree on a limit', 'Decide together who will reply and say what you can offer. Avoid blaming one partner for a decision you have made jointly.']
    ],
    why: ['The same request can mean loyalty to one person and a commitment their budget cannot sustain to another. Naming both meanings lets you talk about the actual decision instead of deciding whose family values more.'],
    next: [['Work through a real request together', 'couple-family/shared-decision'], ['Draft a reply you can both stand behind', 'couple-family/answer-family-pressure']]
  }
};

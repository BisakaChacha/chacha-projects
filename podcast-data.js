const podcastEpisodes = {
  silence: 'A conversation about how the ordinary hours at home can shape whether children feel free to tell their father what is happening in their lives.',
  hurt: 'Explore how providing for a family can coexist with behaviours that hurt, and what changes when warmth and attention become part of everyday care.',
  healing: 'Consider what it takes to hear a painful account, set aside expectations of gratitude, and let repair take the time it needs.',
  control: 'An exploration of the difference between giving a child support and deciding in advance who they should become.',
  avoid: 'A conversation about the pressures parents carry, how to start an honest family discussion, and what to do when someone cannot take part.',
  fear: 'Explore how family expectations, repeated comparisons and ideas about being strong can shape the way people speak and listen.',
  'start-over': 'A conversation about changing direction in adult life and staying connected when a child’s idea of success differs from their parent’s.'
};

const relatedEpisode = {
  distance: 'silence', hurt: 'hurt', healing: 'healing', control: 'control', difficult: 'avoid',
  understand: 'fear', expectations: 'start-over', apology: 'healing', trust: 'healing',
  patterns: 'fear', boundaries: 'avoid', 'adult-pushback': 'avoid', 'adult-contact': 'silence',
  'father-listen': 'control', 'father-advice': 'control', 'mother-space': 'start-over',
  'mother-mediator': 'hurt', 'couple-argument': 'fear', 'couple-family': 'avoid'
};

const topicEnrichment = {
  distance: 'Think about a familiar evening. If most exchanges began with unfinished homework, a mistake, or a question about progress, a child may have learned to offer the shortest safe answer. An adult who rarely calls may be responding to what a call has meant in the past. A parent can begin by changing what the next conversation asks of their child.',
  hurt: 'A parent can remember being available and involved while their child remembers feeling watched or corrected. Give both memories enough detail to understand what happened. If you were the one who was hurt, you can describe the impact before deciding how much you want to understand about the parent’s reasons.',
  healing: 'Start with a change someone can recognise on an ordinary day. A family may be able to agree that a private story should stay private, even while people remember a painful event differently. Agreement about forgiveness, closeness, or the whole past can take longer, and each person gets a say in whether to pursue it.',
  control: 'Imagine tending a young tree. It needs care at particular times, and forcing every branch into a preferred shape can damage the growth you were trying to support. With a child, ask which limits meet a present need and which are attempts to secure a future you chose for them.',
  difficult: 'Ask someone about one experience that belongs to them. “What was it like trying to keep the household going that year?” gives a parent a smaller, clearer question than “Why were you always so hard on us?” The answer may explain something. You can still return to what you need them to hear.',
  understand: 'Repeated comparisons can teach a child to look for where they fell short before noticing what went well. When you describe that history, choose one phrase or moment you remember. Say how it landed and what kind of response would help you now.',
  expectations: 'Leaving a respected job, choosing a different place to live, or pursuing a quieter life can feel like losing a family’s investment to one person and finding a direction to another. Make room for both reactions without making your choice conditional on approval.',
  apology: 'An apology gets clearer when it stops trying to prove how much care came before the harm. Say what you did, acknowledge what the other person has told you about it, and offer a change they can see. They decide how much they want to say or do after that.',
  trust: 'The small test of a promise arrives later, when there is no difficult conversation happening. If you agreed to ask before sharing private news, the change is whether you ask when someone else wants to know. Keep the commitment specific enough that another person can see it.',
  patterns: 'A familiar response can start before you know what you are reacting to. Notice the urge to issue an instruction when you could make a request, or the moment anger arrives before you can name the worry underneath it. That is a concrete place to practise something different.',
  boundaries: 'If someone keeps returning to a subject you have declined to discuss, you can choose what to do next without explaining your whole history again. A boundary becomes useful when it tells you the action you can take, and when you have thought about whether it is safe to take it.',
  'adult-pushback': 'Pushback can sound like a request for more information while asking you to reopen a decision you have already made. Prepare one answer you can repeat and decide when you will end the exchange. That gives you something to do if a good explanation stops being useful.',
  'adult-contact': 'Contact has several parts: who initiates it, how long it lasts, where it happens, and what can be discussed. You can change one part without deciding the whole future of the relationship. You can also take space and leave the decision about future contact open.',
  'father-listen': 'When your child describes a difficult memory, you may recognise the scene and disagree with what it meant. Stay with their meaning long enough to say it back. You can use your own memory later to understand what you were doing, once you have heard what they experienced.',
  'father-advice': 'A useful offer of help gives the other person an answer they can reasonably say no to. Ask what kind of help they want, and name any part of the decision that affects you directly. Then let their choice stand without fixing it through a second conversation.',
  'mother-space': 'The routines that once made closeness easy may have suited a different stage of your child’s life. Ask what contact could fit them now, and consider which expressions of care have no expectation of an immediate response.',
  'mother-mediator': 'Notice the difference between hearing someone out and being expected to relay a complaint, secure an apology, or explain another person’s silence. You can listen to the feeling and decline the job of arranging the outcome.',
  'couple-argument': 'Every repeated argument has a turn. A request about dishes becomes a verdict about who does more, or a discussion about a visit turns into criticism of one person’s family. Notice that turn and agree on a way to return to the narrower problem.',
  'couple-family': 'When relatives ask for time, money, or help, each partner may hear a different obligation. Work out what the request costs the household and what saying yes means to each of you. That makes it possible to give an answer you can both stand behind.'
};

const resourceEnrichment = {
  'parent-reflection': 'Begin with a detail that matters to the child: the sound of you arriving, the question you asked first, or what happened when they had good news. Try telling that part of the story in plain language before explaining what you hoped to achieve.',
  'understanding-silence': 'An unanswered message leaves room for several stories. Compare the one you fear with the information you have. You may know their last reply was brief. You do not yet know what they make of the relationship.',
  'reaching-out': 'Before inviting more contact, change what you are asking the other person to do. A short invitation gives them a choice. A message about how much their silence hurts can make them responsible for your feelings before they have decided whether to talk.',
  'finding-words': 'Leave one part of the opening deliberately small: name one concern, one invitation, or one acknowledgement. The moment after the first sentence belongs to the other person, including their choice to leave it unanswered.',
  'emotional-safety': 'Consider a child who can disagree about a rule but learns that speaking frankly costs them warmth or approval. The sensation of being free to speak depends partly on what happens after they do.',
  'intention-impact': 'A question about homework can mean help is available. If it is the opening to nearly every conversation, the same question can start to feel like an inspection. Look at the pattern of exchanges when thinking about how your care is received.',
  'estrangement': 'Two people can both remember an old rupture and attach different meanings to a long pause afterwards. Listen for whose perspective a particular account includes, and take care when making guesses about the person who is absent from it.',
  'name-the-harm': 'Separate the event from the other person’s explanation of it. Write the explanation in a different paragraph, if it belongs on the page at all. That gives you a chance to read your own experience without immediately defending the person who hurt you.',
  'own-account': 'Name a detail you usually dismiss, such as what you stopped sharing afterwards or whose company you began avoiding. Imagine noticing that change in someone you care about. What would you ask them?',
  'name-the-impact': 'A sentence about what happened can be followed by a sentence about what you need next time. If the discussion turns towards whether the other person meant to hurt you, you can return to the particular request you came to make.',
  'readiness': 'A family might agree to have a meal together and still disagree about talking about a painful year. Ask for agreement to the actual subject, as well as a way to stop if someone has had enough.',
  'small-repair': 'Choose an action that would matter even if nobody thanked you. For example, if you have been sharing someone’s news without their agreement, ask before you share it and accept no without asking them to justify it.',
  'guidance-or-control': 'Before offering a rule or a plan, name who bears the consequence. A shared expense may need an agreement. A personal choice may simply be one you would make differently. Treating those two situations alike is one way advice can become pressure.',
  'behind-the-urgency': 'Fear about money or status can make one path look like the only responsible one. Describe which risk is still present in your child’s life and which one comes from the past you are trying to keep from repeating.',
  'guidance-research': 'When a rule invites a question or a disagreement, it leaves a different kind of room than a rule that makes a child prove their affection through obedience. Consider the response to questioning as well as the rule itself.',
  'opening-lines': 'Avoid choosing an opening that requires the other person to agree with your whole account before they can listen. Try a single event, followed by a question they can answer from where they were sitting.',
  'prepare-the-talk': 'Agree only to the conversation you are actually ready to have. If you want to talk about why an invitation changed, leave old disagreements about holidays and care commitments for another time.',
  'being-heard': 'Decide whether you want a listener, a change of behaviour, or help thinking about a decision. Saying which one you need before you tell the story can stop a well-meant answer from taking the conversation somewhere else.',
  'chosen-or-inherited': 'Wanting a stable income can be a value you share with your family, even when you disagree about the work that would provide it. Separate the thing that matters to you from the single route someone else imagines for getting there.',
  'small-experiment': 'Pick an experiment that produces information. A trial shift, a weekend project, or a conversation with someone who chose a similar path can teach you more than rehearsing the argument you expect at home.',
  'self-directed-choice': 'A person can respect what a parent invested in and still ask what they would choose with the experience they have today. Consider where responsibility ends and approval begins.',
  'meaningful-apology': 'Listen for a sentence that names something you did. If your draft mainly describes how much you gave or how hard you had it, keep that part for a different conversation. Make the repair something you can carry out yourself.',
  'say-sorry': 'The apology can stay on the table if someone is not ready to welcome it. Continue to do what you said you would change, and give them room to decide whether they want to speak about it again.',
  'apology-research': 'A useful test of your wording is whether someone can tell what you recognise and what you will do about it. Their response remains a decision they get to make.',
  'small-commitments': 'Make the agreement specific enough to happen on an ordinary day. “Next time someone asks, I will tell them it is yours to share” is easier to live out than a promise that the relationship will always feel different.',
  'trust-research': 'If trust was broken around information, money or showing up, keep the new commitment close to that area. Improvements elsewhere may be welcome without answering the concern the person still has.',
  'map-a-pattern': 'Try writing down what you would have said in the house where you grew up. Then describe the person in front of you now and what they were actually asking. The distance between those two accounts can help you spot the reaction you inherited.',
  'interrupt-the-pattern': 'Pay attention when you start treating someone’s frustration as evidence that they are the problem. Change one move by saying what you are doing in the exchange and asking whether they want to continue.',
  'try-a-replacement': 'Practise turning one command you often use into a genuine request. Include how you will respond to a different answer. Without that second part, your new phrasing can still carry the old expectation.',
  'communicate-a-limit': 'Before naming the limit, choose what happens if it is crossed. Leaving the conversation or declining the invitation ordinarily belongs to you. Agreeing that the limit is fair belongs to the other person.',
  'boundary-phrases': 'You can keep a kind tone and give a clear answer. Say what you will do next, such as calling tomorrow or changing the subject. You can repeat that answer without reopening the reason for it.',
  'guilt-and-limits': 'Ask what you have actually promised. Feeling guilty may point to an old expectation. If there is a real commitment in the situation, you can honour it or discuss changing it directly.',
  'keep-a-limit': 'Practise the moment after the first answer. If you are asked again, repeat the limit once and follow through on the action you chose. That is often where the old negotiation would restart.',
  'respond-to-pushback': 'The second answer can be shorter than the first. If someone already knows why you chose the limit, repeating every reason can give the impression you are inviting them to decide it with you.',
  'choose-contact': 'Start with one variable. A call rather than a visit, thirty minutes rather than a full afternoon, or fewer personal subjects may give you a form of contact you can evaluate. Taking space is also a possible choice.',
  'ask-for-space': 'Be clear about whether you want them to wait until you reach out, or whether you are inviting contact in a different form. Avoid giving a date you feel forced to keep if your answer is still uncertain.',
  'hear-it-out': 'Use one sentence to check that you have heard what they meant. If they correct you, repeat the correction before adding your explanation. That tells them they can affect how you understand the exchange.',
  'hear-the-impact': 'Even when you remember it differently, you can reflect the effect the other person is describing. Ask whether they want to talk further before giving the reasons you remember.',
  'offer-advice-once': 'If your child says they want a listening ear, pause before turning the answer into a plan. If money or a shared responsibility is affected, name that separately so your concern has a clear boundary.',
  'offer-options': 'Limit yourself to options you can genuinely leave with the other person. If only one answer is acceptable to you, name your constraint directly instead of presenting the exchange as a choice.',
  'agree-on-contact': 'Ask about a routine in concrete terms. They may be able to say whether Sunday lunches still work before they can answer a bigger question about needing space. Leave room for them to suggest something else.',
  'ask-what-fits': 'One short invitation works best when it leaves the timing and the answer open. If they do not respond, give the offer time instead of sending a follow-up that asks them to reassure you.',
  'step-out': 'Before agreeing to help, listen for the job inside the request. Comforting someone, repeating their complaint, and securing a reply are three different roles. Choose the one you can take on without crossing anyone’s boundaries.',
  'decline-to-carry-it': 'When you decline to relay a message, protect the privacy of what you were told. You can say you are available to listen without reporting back to the rest of the family.',
  'plan-a-pause': 'Choose a cue either of you can name before the argument becomes personal. During the pause, let the other person have space. When you return, check whether you are both ready before starting on the original issue.',
  'pause-then-return': 'Say which conversation you intend to return to and when you are likely to be available. If either person can no longer speak freely or step away, put the shared exercise aside.',
  'shared-decision': 'Give the request a number or a date where possible. A monthly payment, a weekend visit, and a commitment to care for someone indefinitely are different decisions. Put the actual commitment in words before trying to agree.',
  'answer-family-pressure': 'Try drafting the reply without making one partner the obstacle. If you have agreed to a short visit, give the time you can offer. If you have not agreed yet, say when you expect to have an answer.'
};

const resourceRewrites = {
  'parent-perspective': {
    title: 'The parent’s world',
    summary: 'When providing, guiding and being present still leave a child feeling that there was little room to be heard.',
    body: [
      'A parent can spend a whole working day making sure the family has what it needs and come home ready to help again. There is homework to check and a mistake to put right. From inside that evening, asking about school may be the most familiar way to show interest. A child who was hoping to tell a story may learn that their parent is available mainly when something needs fixing.',
      'That difference can be hard to see while everyone is young. A parent is watching what the child will need later: a good education, the ability to support themselves, a way through difficulties the parent knew too well. The child is also watching the relationship they have today. Can they bring home good news and enjoy it for a moment? Can they admit they are frightened before being told how to be stronger?',
      'A parent’s own history can explain why an uncertain choice feels urgent. If they grew up with few chances, a child turning away from a secure path may feel frightening. A useful distinction is between a danger the child is facing now and a fear the parent remembers. Naming the fear makes it easier to offer help while leaving room for the child to have a different plan.',
      'If contact has become rare, try remembering one ordinary visit or call from the child’s side. What did you ask first? What happened when they answered in a way you had not expected? If they welcome contact, try an exchange with no advice attached. Ask about something they care about and stay with their answer.',
      'If they have asked for space, giving it is part of the change. Use that time to think about what you want to make possible in a future conversation, even if it never happens. You can practise listening and carrying your own disappointment without asking them to take care of it.'
    ]
  },
  'child-perspective': {
    title: 'The adult child’s world',
    summary: 'What it can feel like to stay connected when family conversations keep turning into comparisons, advice or a test of loyalty.',
    body: [
      'You can love someone and still brace for their call. A familiar question about school, work or your plans may sound ordinary to anyone overhearing it. You hear the answers that used to follow: how somebody else was doing, what you should have chosen, or which part of your good news did not go far enough.',
      'When the exchanges recur, you might start editing what you tell the family. You mention the result without saying how much you enjoyed the work. You keep the uncertain parts private because every uncertainty tends to become somebody else’s plan. By the time you are an adult, even a quiet conversation may carry the memory of the old routine.',
      'Try separating the conversations you would still like to have from the ones you find yourself avoiding. A walk, a short call or a visit on your own terms may feel possible. A discussion about the career you chose may be a subject you do not want to share at the moment. You can make a choice about that subject without deciding the entire relationship at once.',
      'If you do speak, ask yourself what you need most from one conversation. Being heard, getting an apology, and changing a shared arrangement are different requests. Start with the one you can put into words and decide in advance how you will respond if the other person cannot meet it.'
    ]
  },
  'different-timelines': {
    summary: 'One family member may be ready to speak about the past while another is ready to change only what happens next.',
    body: [
      'A person who has been preparing to talk may arrive with years of thought behind them. Their sibling or parent may have heard about the problem last week. Acknowledging the different starting points lets people be clearer about what they are ready to take part in today.',
      'Someone can begin acting differently before either person knows what a reconciliation would look like. If a relative has had personal news shared without permission, there is a clear change to make today. Agreement about what that incident says about the relationship can come later if both people want to discuss it.',
      'Before asking for a longer conversation, say what you are taking responsibility for and ask how much the other person wants to talk about. Their decision to wait can coexist with your decision to start changing how you behave.'
    ]
  },
  'advice-and-listening': {
    summary: 'Advice can be intended as care and heard as a judgement when someone has come to be understood.',
    body: [
      'A parent may hear uncertainty and reach for a plan because a plan is something they can offer. The adult child may hear that answer against a long history of being corrected or compared. If they are already unsure how their choice will land, advice arriving first can feel like confirmation that their own judgement is in doubt.',
      'Give the exchange a moment to settle before solving it. If you are the listener, ask whether the person wants you to listen or help think about options. If you are the one who has brought a difficult subject, say what you are ready to hear and which parts of the decision you are keeping for yourself.',
      'When they do want advice, ask what they have already considered. It can turn an encounter about what they should have known into a discussion of the situation they are actually in.'
    ]
  },
  'two-speeds': {
    summary: 'The person making a change feels the effort now. The person deciding whether to trust it is also remembering what happened before.',
    body: [
      'One person can look back on a difficult week and be proud they kept their word. The other can notice the same effort and still think about earlier promises that faded once the subject stopped being urgent. Both people are describing something that matters to the next decision they make.',
      'If you are making the change, keep it specific enough to continue without an audience. A person who is still deciding whether the new pattern will last should be able to notice it later, on an ordinary day, without being asked to reward it with trust.',
      'If you are on the other side, you can recognise a change while keeping the amount of contact that feels right today. Appreciation and readiness do not have to arrive at the same time.'
    ]
  }
};

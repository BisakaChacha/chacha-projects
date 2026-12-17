const { guides, newPieces, safety, standAlone, parents, discipline, autonomy } = require('./audience-words.cjs');
const review = 'Audience-informed editorial review draft';

const journeys = {
  distance: {
    opening:'The last exchange may have been an ordinary call that ended early, a precise complaint you did not expect, or a request for no contact. Begin with what your child actually said about what is welcome.',
    choices:[
      ['We still speak, but they share very little','Change one ordinary conversation. If they mention an upsetting day, ask one question about it and see whether they want help before offering it. Look for whether they can finish a story without being corrected.'],
      ['They have told me what hurt them','Listen for the example they chose. Reflect it back and ask if you understood. Decide what you can change about that action, including when you remember other details differently.'],
      ['They have asked for space or stopped answering','Respect an explicit request for no contact. Leave messages unsent and do not pass them through other people. If several attempts have gone unanswered, stop initiating for now and take the worry to someone who can help you think privately.'],
    ],
    why:['Someone can remember the school fees and the hours at work very clearly. Their child may remember waiting to hear whether a small mistake would become the main subject of the evening. The parent can acknowledge a specific effect while holding on to what making a living for the family required.','When a child keeps their distance, pay attention to what they have already chosen or said. A repeated invitation can feel very different to the person receiving it than to the one who hopes this will be the first invitation to get an answer.'],
    start:'resource:distance/reaching-out',
    featured:['resource:distance/child-perspective','workbook:distance','resource:father-listen/hear-it-out'],
    related:['world:father-listen','world:apology','world:trust','world:adult-contact'],
  },
  hurt: {
    opening:'Sometimes the hurt is still happening. Sometimes the difficult part now is that the person whose acknowledgment you want keeps changing the subject, or is no longer alive.',
    choices:[
      ['I want them to recognise one thing','Write what you would want them to hear and the smallest response that would be meaningful. Consider whether speaking is safe and whether a single clear request would be a useful experiment.'],
      ['I have tried and ended up defending myself again','Choose a way to keep your account somewhere it can be heard. Decide what you are comfortable sharing, or which kind of contact is possible without returning to the dispute.'],
      ['We may never have the conversation','Give yourself somewhere to think about what happened and what you still wish were different. If the person has died, allow yourself to decide what you want to remember privately and whether you would like support.'],
    ],
    why:['Context can explain some of the pressure somebody was under, as when a parent was trying to hold the household together with uncertain work. Impact is a separate question. It includes what a child learned they had to hide in order to avoid a reaction. You can respect the complexity of both experiences.'],
    start:'resource:hurt/name-the-harm',
    featured:['resource:healing/after-a-parent-dies','resource:understand/being-heard','worksheet:hurt'],
    related:['world:understand','world:adult-contact','world:healing'],
    sources:[standAlone],
  },
  understand: {
    opening:'You may have rehearsed the conversation many times because the last one ended with advice, accusations of ingratitude, or somebody walking away. Begin by deciding what you need from the next exchange.',
    choices:[
      ['They might give me a few minutes','Ask for that time and name one subject. Try “Can I tell you what happened before we exchange advice?” You can decide what to do when they answer.'],
      ['I have explained several times and they still dismiss it','If you need to tell them a decision, keep it brief. If your need is to be heard, consider someone who can listen without asking your parent to agree.'],
      ['It could cost me housing, support, or safety','Consider a private plan before sharing more. Think about what you rely on, whether your communications are private, and who could help you assess your options.'],
    ],
    why:['People sometimes advise because advice feels like care. Even a caring intention can place a limit on what the next person feels able to share. Once you see that the pattern keeps repeating, you can use that information to decide what you want to say and where.'],
    start:'resource:understand/being-heard',
    featured:['workbook:when-they-will-not-listen','resource:hurt/name-the-harm','resource:understand/advice-and-listening'],
    related:['world:hurt','world:adult-pushback','world:adult-contact','world:difficult'],
    sources:[standAlone,safety],
  },
  healing: {
    opening:'A family conversation can bring relief even while the people who took part need different things afterwards. Ask what they are freely willing to do and what would make the next step safe.',
    choices:[
      ['We both want to try something different','Agree on one recent event or behaviour. Give each person a chance to speak, pass, or stop. Leave with one concrete change people can freely make.'],
      ['I am the only one who can see a problem','Identify something you can do without their agreement. You can stop bringing up a subject in public or choose where and how long to visit.'],
      ['They repeatedly decline or I do not feel safe','Respect a refusal. If there are threats, monitoring, violence, or fear of punishment, seek individual support and put a joint discussion aside.'],
      ['We may never rebuild the relationship','Decide what contact or distance is right for you now. Consider what support might help you live with what remains unresolved, including after a death.'],
    ],
    why:['A clear apology, a willingness to change and renewed contact can each happen at different times. People can choose one change without agreeing on every detail of the past or making a promise about future closeness.'],
    start:'resource:healing/small-repair',
    featured:['resource:healing/different-timelines','workbook:first-honest-conversation','resource:healing/after-a-parent-dies'],
    related:['world:trust','world:apology','world:boundaries'],
    sources:[standAlone,safety],
  },
  trust: {
    opening:'An honest talk may bring hope. To decide what you can rely on, watch what changes between conversations and whether each person is free to choose when to be closer.',
    choices:[
      ['We are both willing to try one change','Agree on a specific behaviour and choose when to check whether it happened. Ask before sharing private news, for example, and review how that works after several ordinary days.'],
      ['I am keeping my side, but the old pattern keeps returning','Protect the part you control. Change what you share or how you meet while you decide what you can reasonably rely on.'],
      ['Another talk is unwanted or unsafe','Respect a decision to stop. If contact comes with threats or surveillance, consider private support and a plan that does not depend on another conversation.'],
    ],
    why:['A promise can matter and still take time to test. When people give different accounts of the past, an agreement about the next ordinary interaction gives them something specific to observe.'],
    start:'resource:trust/small-commitments',
    featured:['worksheet:trust','resource:trust/two-speeds','resource:healing/different-timelines'],
    related:['world:healing','world:apology','world:adult-contact'],
    sources:[standAlone,safety],
  },
  control: {
    opening:'A child brings home a result you did not expect. Before you react, separate what you hope they will learn from what you fear will happen to them.',
    choices:[
      ['A young child’s behaviour could hurt someone','Stop the action and explain the immediate limit in words they can understand. Show them a safe way to meet the same need or return to the activity.'],
      ['A teenager has broken a shared rule','Name who is affected and what the rule is for. Agree on a realistic way to handle the next late return or missed check-in. Let them propose a solution you can consider.'],
      ['My adult child is choosing something I would not choose','If they want advice, share the specific risk you see. State what help you can offer, then let them decide what to do.'],
    ],
    why:['Teaching an action or protecting a real limit gives the child information they can use. Shame, comparisons and threats to withdraw affection put pressure on the child’s sense of worth. You can take the need for structure seriously and think about what your response actually teaches.'],
    start:'resource:control/guidance-or-control',
    featured:['worksheet:control','resource:control/behind-the-urgency','resource:control/guidance-research'],
    related:['world:father-advice','world:patterns','world:expectations'],
    sources:[discipline],
  },
  expectations: {
    opening:'You may be thinking about changing work, moving out, or saying that you cannot cover the next family expense. Begin by separating what you want, what others depend on and what you rely on yourself.',
    choices:[
      ['I am still deciding what I want','Choose one decision you can test on a small scale. Give each option reasons that matter to you as well as practical costs.'],
      ['People rely on my time or money','Write down the arrangement as it works now, including emergencies and care nobody else has agreed to take on. Consider one bounded contribution you can sustain or share.'],
      ['I depend on support that could be withdrawn','Check the practical cost before making a declaration. A private plan and a change you can reverse may be a better first move while you work out your options.'],
    ],
    why:['Duty can express affection, reciprocity and solidarity. It can also quietly grow into a job that only one sibling is expected to do. If everyone can see what care costs and what it provides, there is more room to choose what can realistically be carried forward.'],
    start:'resource:expectations/small-experiment',
    featured:['worksheet:expectations','resource:expectations/chosen-or-inherited','essay:honour-and-boundaries'],
    related:['world:adult-pushback','world:couple-family','world:boundaries'],
    sources:[autonomy,safety],
  },
  'mother-mediator': {
    opening:'You may be the person your children talk to when something goes wrong. You may also have worries and limits of your own. Begin by asking what kind of support both you and your child need.',
    choices:[
      ['Someone wants me to take a message','Check what the person wants shared. When it is safe to do so, offer to listen and let the other adults speak for themselves.'],
      ['My child is worried about how they are being treated','Hear them somewhere private. Consider what would help them feel safe today and who can advise you without involving the person they fear.'],
      ['I am carrying more than I can manage','Find a trusted person who will keep the conversation private. Consider which part is yours to do and which part needs outside support.'],
    ],
    why:['Being close to a child does not make you responsible for settling every conflict. When someone is afraid of harm or retaliation, treat that as a safety concern and seek individual support before considering any shared discussion.'],
    start:'resource:mother-mediator/step-out',
    featured:['resource:mother-mediator/decline-to-carry-it','worksheet:mother-mediator'],
    related:['world:mother-space','world:healing','world:boundaries'],
    sources:[safety],
  },
};

const audienceProfiles = {
  adult: ['What do you still want to be able to say to your family?', 'Begin where you most often get stuck, whether you want a parent to acknowledge something, need a boundary you can maintain or are making a life decision while relying on family support.',
    'resource:hurt/name-the-harm', [['Being heard and deciding whether to speak',['understand','hurt','difficult']],['Support, duty and deciding for yourself',['expectations','adult-pushback','boundaries']],['Deciding how much contact feels possible',['adult-contact','trust','patterns']]]],
  father: ['What would your child be able to tell you without rehearsal?', 'Explore how provision, authority and fear can sit alongside a child’s need to be heard. Begin with a behaviour you can change even if your child is quiet.',
    'resource:father-listen/hear-it-out', [['Listening before explaining',['distance','father-listen']],['Setting limits without taking over',['control','father-advice']],['Accountability over time',['apology','trust','healing','patterns']]]],
  mother: ['What are you carrying in this relationship?', 'Find a private place to think about your own experience as well as your child’s. Explore what needs support, what needs a boundary, and what kind of contact or conversation each person can choose.',
    'resource:mother-mediator/step-out', [['My experience and my child’s safety',['mother-mediator','difficult']],['Staying connected as care changes',['mother-space','distance','control']],['Taking responsibility and restoring trust',['apology','trust','healing','patterns']]]],
  couple: ['What is ours to work out together?', 'Start with one recurring event. Notice what each of you is carrying, what you each owe your families, and whether both of you feel free to pause or disagree.',
    'resource:couple-family/shared-decision', [['Repeated conflict and repair',['couple-argument','difficult','trust']],['Responsibilities to our families',['couple-family','patterns','boundaries']],['Making one shared change',['healing']]]],
  'young-parents': ['What do I want my child to learn from my response?', 'Choose an ordinary moment such as a rushed morning, a rule that was broken or an upsetting school result. Decide which part of your own upbringing you want to carry forward.',
    'resource:control/guidance-or-control', [['What a limit teaches',['patterns','control']],['Repair after a hard moment',['apology','father-listen','trust']]]],
  family: ['What can each of us freely take part in?', 'Families can share a history and remember it differently. Start with what people are willing to discuss, what each person can do, and what needs to be handled privately.',
    'resource:healing/small-repair', [['Agreeing what we can talk about',['healing','difficult']],['Changes we can observe',['trust','patterns','boundaries']]]],
};

function applyAudienceRevision(catalog, helpers) {
  const { esc, heading, paragraph, custom, join, classes } = helpers;
  const { records, terms, audiences } = catalog;
  const byKey = new Map(records.map(record => [record.key, record]));
  const mark = record => { record.origin = review; };
  const sections = copy => join(...copy.map(([title, ...paras]) => join(title && heading(title),...paras.map(paragraph))));
  for (const [id, version] of Object.entries(journeys)) {
    const record = byKey.get('world:'+id);
    record.summary = version.opening;
    record.content = join(custom('<section class="decision-panel" id="next"><h2>What you can do next</h2>'+
      version.choices.map(([title,body])=>'<div class="decision-option"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></div>').join('')+'</section>'),
      heading('Why this can happen'),...version.why.map(paragraph));
    const existingSources = record.meta.sources || [];
    record.meta.sources = [...new Map([...existingSources,...(version.sources||[])].map(note=>[note[1],note])).values()];
    record.links = {...record.links,start:[version.start],featured:version.featured,related:version.related};
    mark(record);
  }
  for (const [id, guide] of Object.entries(guides)) {
    const record = byKey.get('resource:'+id);
    record.title=guide.title;
    record.summary=guide.summary;
    record.content=sections(guide.sections);
    record.meta.sources=guide.sources;
    if (guide.scenarios) record.meta.activity={scenarios:guide.scenarios};
    mark(record);
  }
  for (const piece of newPieces) {
    records.push({
      key:piece.key,slug:piece.slug,type:piece.type,title:piece.title,summary:piece.summary,
      content:sections(piece.sections),terms:classes(piece.worlds,piece.audiences,piece.format),
      origin:review,meta:{sources:piece.sources||[],activity:{prompts:piece.prompts||[]}},
      links:{related:piece.worlds.map(id=>'world:'+id)},
    });
  }
  const follow = {
    'hurt/name-the-harm':['resource:understand/being-heard','resource:healing/after-a-parent-dies','world:adult-contact'],
    'understand/being-heard':['workbook:when-they-will-not-listen','resource:hurt/name-the-harm','world:adult-pushback'],
    'apology/meaningful-apology':['workbook:apologise-to-your-child','resource:trust/small-commitments'],
    'control/guidance-or-control':['worksheet:control','resource:control/behind-the-urgency','resource:control/guidance-research'],
    'healing/different-timelines':['essay:honour-and-boundaries','resource:healing/after-a-parent-dies','world:adult-contact'],
    'trust/small-commitments':['worksheet:trust','workbook:first-honest-conversation'],
    'father-listen/hear-it-out':['workbook:listen-without-defending','resource:apology/meaningful-apology','resource:distance/reaching-out'],
    'expectations/small-experiment':['worksheet:expectations','world:adult-pushback','essay:honour-and-boundaries'],
    'mother-mediator/step-out':['world:mother-space','worksheet:mother-mediator'],
  };
  for (const [id, references] of Object.entries(follow)) byKey.get('resource:'+id).links.related=references;
  byKey.get('page:journal').links.featured.unshift('essay:honour-and-boundaries');
  const adultStarter = byKey.get('resource:adult-pushback/respond-to-pushback');
  adultStarter.meta.activity.scenarios.push(
    ['They say setting a limit means I am ungrateful','I shouldn’t have expected you to understand.','I value what you’ve done. I can still decide when I am available for a call.'],
    ['They threaten to withdraw support','Then I never want your help again.','I need time to think about what that would mean. I’ll end this conversation for today. Use only if leaving is safe.']
  );
  mark(adultStarter);
  for (const [id,[question,description,first,groups]] of Object.entries(audienceProfiles)) {
    terms.chacha_perspective[id].description = question+' '+description;
    audiences[id].start=[first];
    audiences[id].groups=groups.map(([label,ids])=>[label,ids.map(world=>'world:'+world)]);
  }
  mark(byKey.get('page:journal'));
}

module.exports = applyAudienceRevision;

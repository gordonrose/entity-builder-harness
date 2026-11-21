import {PageContainer,Grid,GridItem,Heading,Text,List,ListItem,Quote} from "@kanbien/design-system";

export function BrochureArticle({productName}:{readonly productName:string}) {
 return <PageContainer width="reading"><Grid composition="single"><GridItem>
  <article aria-labelledby="brochure-article-title">
   <header>
    <Text variant="eyebrow">Field notes / Working together</Text>
    <Heading level={2} variant="title" id="brochure-article-title">Make room for the work that matters</Heading>
    <Text variant="subtitle">A calmer week does not start with a better to-do list. It starts with a clearer idea of what deserves your attention.</Text>
    <Text variant="caption">From the {productName} team · 4 minute read</Text>
   </header>

   <Text>Monday morning arrives with a familiar collection of open tabs, half-finished conversations and things that seemed urgent on Friday. Before the first meeting begins, the week can already feel spoken for.</Text>
   <Text>The instinct is to get organised: sort the list, colour the labels, move a few cards. There is comfort in making work look tidy. But a tidy list can still leave a team moving in several different directions. The more useful question is not <em>how do we fit all of this in?</em> It is <em>what are we trying to make possible?</em></Text>

   <section aria-labelledby="article-outcome">
    <Heading level={3} id="article-outcome">Start with an outcome, not a longer list</Heading>
    <Text>A task describes an activity. An outcome describes what will be different when that activity is finished. “Review the onboarding screens” tells someone where to spend time. “Help a new customer complete their first project without asking for help” gives that time a purpose.</Text>
    <Text>That small change creates room for judgement. A designer, developer and support colleague can bring different ideas to the same problem without losing sight of what they share. The plan becomes a conversation about progress, rather than a contest to close the most tickets.</Text>
    <Quote>A useful plan makes the next decision easier, not just the next task more visible.</Quote>
   </section>

   <section aria-labelledby="article-next-step">
    <Heading level={3} id="article-next-step">Make the next step small enough to take</Heading>
    <Text>Big intentions are useful for direction and less useful on a Tuesday afternoon. Once the outcome is clear, look for the smallest piece of work that could teach you something. It might be a conversation, a rough sketch or a single improvement to an existing screen.</Text>
    <Text>Before starting, agree on three things:</Text>
    <List>
     <ListItem><strong>What will change?</strong> Describe something a person will be able to do, not simply an artefact the team will produce.</ListItem>
     <ListItem><strong>Who will move it forward?</strong> Give the next step an owner without turning that person into the only contributor.</ListItem>
     <ListItem><strong>How will we know enough?</strong> Choose a useful signal and a moment to look at it together.</ListItem>
    </List>
    <Text>None of this requires a perfect brief. A few shared sentences can be enough to begin. The point is to make uncertainty visible while there is still time to respond to it.</Text>
   </section>

   <section aria-labelledby="article-context">
    <Heading level={3} id="article-context">Leave a trail that someone else can follow</Heading>
    <Text>Work rarely happens in one uninterrupted sitting. People change focus, join a project halfway through or return after a few days away. A good handover should not depend on finding the one person who remembers why a decision was made.</Text>
    <Text>Write down the reason, not just the result. “We chose the shorter form because new customers do not have this information yet” is more helpful than “Form updated”. Keep the explanation close to the work, where the next person is likely to look for it.</Text>
    <Text>This is not documentation for its own sake. It is a way of being considerate of someone else’s attention—including your own, a month from now.</Text>
   </section>

   <section aria-labelledby="article-finish">
    <Heading level={3} id="article-finish">Finish the week with a better question</Heading>
    <Text>At the end of the week, count completed tasks if that helps. Then ask what those tasks made possible. What became clearer? Where did someone get stuck? What can you stop doing because you now know enough?</Text>
    <Text>The aim is not a week without interruptions or a board with nothing left on it. It is a team that can explain what matters, see what is moving and choose its next step with a little more confidence.</Text>
    <Text><mark className="ds-colour-accent-subtle"><strong>Start there.</strong></mark> The list can come afterwards.</Text>
   </section>
  </article>
 </GridItem></Grid></PageContainer>;
}

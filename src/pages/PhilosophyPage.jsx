import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./PhilosophyPage.css";

export default function PhilosophyPage() {
  return (
    <div className="pp-page">
      <Navbar />

      <div className="pp-container">
        <div className="pp-hero-row">
          <div className="pp-hero-left">
            <Link to="/" className="pp-back">← Back to Portfolio</Link>
            <h1 className="pp-title">My Philosophy</h1>
            <p className="pp-core">"Live in the present, aware in every moment."</p>
          </div>
          <div className="pp-hero-right">
            <img
              src={`${import.meta.env.BASE_URL}images/luffy_gif.gif`}
              alt="Luffy"
              className="pp-luffy"
            />
          </div>
        </div>

        <div className="pp-divider" />

        <h2 className="pp-heading">My Journey</h2>

        <p>Like many people, I started with a simple path: study, learn technology, become successful, get a good job, and achieve something in life.</p>

        <p>But one day, something changed.</p>

        <p>I stopped asking only "How does the world work?" and started asking "How should I live in this world?"</p>

        <p>Questions started filling my mind: Who am I? What is the purpose of life? What is true strength? What is true freedom? Why should I avoid bad habits? How should I think? Why can't I think bigger? What is love? What is success? Why should I do good? Why do I have to work? What should I do every day?</p>

        <p>I literally started questioning everything.</p>

        <p>I realized that I was not made to simply become a mechanical person — be productive, follow every rule, fit into the system, and live the same way everyone else does. I wanted to understand things for myself and find my own way.</p>

        <p>So I started searching.</p>

        <p>I explored philosophy, Buddhism, Osho, Ashtavakra, psychology, science, and spirituality. I read books, listened to thinkers, and questioned their ideas instead of blindly believing them.</p>

        <p>Sometimes I found answers in books. Sometimes in conversations. But most importantly, I found them through my own experiences.</p>

        <p>One thing I understood was that constantly depending on an external God to solve everything may take me away from looking within. As Osho often emphasized, search inward, not only outward. I began to see that many things I was searching for — strength, wisdom, courage, peace, and intelligence — could be developed within me.</p>

        <p>Then I came across Vagabond, and it taught me something powerful. Miyamoto Musashi wanted to become stronger than everyone. At first, strength meant proving his worth by defeating others. But slowly, he discovered that kindness and peace can also be forms of strength.</p>

        <p>And I understood another lesson: "Unrivaled under the heavens" can become only a heat haze — just words. Because in the end, time, fame, power, and material things never stay.</p>

        <p>While searching, I kept coming across words like peace, calmness, wisdom, attachment, suffering, fear, pride, ego, doubt, and regret.</p>

        <p>I realized that our greatest enemies are not outside us, but within us—fear, pride, ego, doubt, regret, and attachment. And the mind can either strengthen them or help us overcome them.</p>
        <p>I began to understand that the mind can be both our greatest friend and our greatest enemy.</p>

        <p>Two people can face the same problem, but one may break mentally while another remains calm. The situation may be similar, but their inner response is different. That made me ask: What is true freedom?</p>

        <p>I began to see freedom not simply as doing whatever I want, but as becoming free from unnecessary mental suffering.</p>

        <p>Then I discovered awareness — observing my thoughts, emotions, and body instead of automatically becoming them. I started practicing mindfulness and meditation.</p>

        <p>Years passed. Questions became observations. Observations became experiences. Experiences became principles.</p>

        <p>And strangely, I noticed that many different thinkers were pointing toward something similar in different words: Live in the present. Be aware.</p>

        <p>I connected this with Bruce Lee's idea: "Be like water, my friend."</p>

        <p>I tried to live in the present, but I failed many times. The present often felt ordinary. Nothing seemed exciting enough to deserve my full attention.</p>

        <p>Then one thought changed my perspective: "There is no light for those who do not know darkness." And also — it's ordinary to love the beautiful, but it's beautiful to love the ordinary.</p>

        <p>I realized I was not appreciating what I already had. I have a functioning body. I can eat, sleep, walk, think, learn, talk, and experience life every day. Yet I often treated these ordinary things as if they were nothing.</p>

        <p>Christopher Nolan expressed a similar idea: "You don't value a moment until it becomes a memory." That hit me.</p>

        <p>I started respecting the ordinary. I became more grateful for food, sleep, health, people, small moments, love, and compassion.</p>

        <p>I also realized that nothing is truly ours forever. Power goes away. Fame goes away. Money and material things go away. Even our time goes away. So why build my entire happiness around temporary things?</p>

        <p>I began to believe that temporary pleasure is not the same as lasting happiness. For me, lasting happiness is closer to calmness, peace, wisdom, gratitude, and creating happiness within myself rather than constantly searching for it outside.</p>

        <p>I also became more interested in godliness rather than simply searching for God — living with qualities such as compassion, awareness, love, and wisdom.</p>

        <p>Along the way, I also understood why we become attracted to certain things. Our environment shapes us. Everything we see, hear, and experience creates patterns in our minds. When something matches those patterns, it can create excitement, fear, attraction, or love.</p>

        <p>Then I realized something simple: We live every day, but we die only once. So I want to actually live.</p>

        <div className="pp-divider" />

        <h2 className="pp-heading">The Mistake</h2>

        <p>But I made a mistake during this journey.</p>

        <p>I tried to stop my thoughts and emotions completely. Whenever I felt emotional, I forced myself to become logical. I thought logic alone would make me stronger.</p>

        <p>Instead, slowly, something disappeared. I was no longer very happy. I was no longer very sad. I wasn't excited. I wasn't hurt. I simply existed. I had entered a kind of void.</p>

        <p>That experience taught me something no book could teach me: Logic without emotion is incomplete. Emotion without logic is blind. Wisdom is understanding both and choosing the wisest action.</p>

        <p>I also learned that trying to control every thought and emotion can create even more suffering. So instead of fighting every thought, I try to observe it, accept it, understand it, and let it pass.</p>

        <div className="pp-divider" />

        <h2 className="pp-heading">What I Learned</h2>

        <p>After all these years of searching, I tried to put everything I learned into one sentence:</p>

        <p className="pp-quote">"Live in the present, aware in every moment."</p>

        <p> These are simply the lessons I have learned so far. Some may change tomorrow. Some may stay with me for the rest of my life.</p>

        <p>I once searched for the perfect goal, the perfect answer, and the perfect way to live. But now my goal is much simpler:</p>

        <p>To be present. To be aware. To appreciate what I have. To keep learning. To live with peace, wisdom, love, and compassion.</p>

        <p>Because perhaps the answer I was searching for was never a destination. The search itself was the journey.</p>

        <p>And the greatest teacher was never a book, a philosopher, or a God outside me. It was life itself.</p>

        <div className="pp-happy-living">
          <span>🌞</span>
          <span className="pp-happy-text">Happy Living</span>
          <span className="pp-happy-by">— Vikram Thatikonda</span>
        </div>
      </div>
    </div>
  );
}

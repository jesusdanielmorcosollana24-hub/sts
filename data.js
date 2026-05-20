// data.js - Comprehensive Master GEC 17 Reviewer Database

const reviewerData = [
    {
        id: "mod1",
        title: "Tech & Human Values",
        proper: `
            <h2>1. Defining Technology</h2>
            <p>The term originates from "techne," meaning art, craft, or skill. It is much more than just the devices in our pockets.</p>
            <h3>Five Ways to Define Technology</h3>
            <ul>
                <li><strong>The Rational Process:</strong> Creating means to order and transform matter, energy, and information to realize certain valued ends.</li>
                <li><strong>The Set of Means:</strong> Tools, devices, systems, methods, and procedures created by the technological process.</li>
                <li><strong>Knowledge:</strong> The facts and procedures necessary to manipulate matter/energy and discover new means for transformations.</li>
                <li><strong>Subset:</strong> A specific group of related technological objects and knowledge.</li>
                <li><strong>The Technological System:</strong> The full complex consisting of the process, objects, knowledge, developers, users, and the emerging worldview that drives it.</li>
            </ul>
            <h3>Six Aspects of Technology</h3>
            <ol>
                <li>Skills, techniques, human activity-forms, or sociotechnical practices.</li>
                <li>Resources, tools, and materials.</li>
                <li>Technological products or artifacts.</li>
                <li>Ends, intentions, or functions.</li>
                <li>Background knowledge.</li>
                <li>The social contexts of design, development, use, and disposal.</li>
            </ol>
            <p><strong>Summary:</strong> Technological systems are the complex of techniques, knowledge, and resources employed by humans to create material and social artifacts that serve functions perceived as useful or desirable.</p>

            <h2>2. The Great Ascent: From Caveman to Cosmonauts</h2>
            <p>Superior Intelligence is what allowed humans to ascend from the Stone Age to a global technological civilization.</p>
            <p><strong>Human-Nature Relationship:</strong> Some argue humans were never part of nature, but always part of technology.</p>
            <p><strong>The Motive:</strong> Scientific and technological creativity, coupled with our needs and desires, propels us to discover and invent theories and tools that transform how we live.</p>
            <p><strong>The Modern Dilemma:</strong> Two modern phenomena are the Growth of technology vs. the Destruction of nature.</p>

            <h2>3. The Three Technological Revolutions</h2>
            <table>
                <tr>
                    <th>Revolution</th>
                    <th>Period</th>
                    <th>Key Characteristics & Impacts</th>
                </tr>
                <tr>
                    <td>Agricultural</td>
                    <td>8000 BC</td>
                    <td>Allowed settled communities; led to more food and greater population density.</td>
                </tr>
                <tr>
                    <td>Industrial</td>
                    <td>1700s</td>
                    <td>Steam and gasoline engines; specialized division of labor; cheaper goods; infrastructure.</td>
                </tr>
                <tr>
                    <td>Knowledge</td>
                    <td>20th Century</td>
                    <td>Better record keeping/communication; flexible programmable tools; globalization.</td>
                </tr>
            </table>
            <h3>The Agricultural Revolution Details</h3>
            <ul>
                <li><strong>Advantages:</strong> Coordinated efforts, specialized skills, and no need for portability.</li>
                <li><strong>Disadvantages:</strong> More work required to maintain a higher, more complex standard of living.</li>
                <li><strong>Societal Emergence:</strong> Morality, law, religion, records, mathematics, astronomy, class structures, and patriarchy.</li>
            </ul>
            <h3>The Industrial Revolution Details</h3>
            <ul>
                <li><strong>Impact on Labor:</strong> Division of labor became more specialized; workers needed fewer individual skills.</li>
                <li><strong>Standard of Living:</strong> Goods became less expensive, increasing the general standard of living.</li>
            </ul>

            <h2>4. Resistance to Technology: Luddites & The Unabomber</h2>
            <h3>The Luddites (1811–1816)</h3>
            <p>British weavers and textile workers who protested the Industrial Revolution by destroying mechanized looms and knitting frames that threatened their livelihoods.</p>
            <ul>
                <li><strong>Ned Ludd:</strong> A potentially fictional figure (also called "King Ludd" or "General Ludd"). Legend says he was a "feeble-minded" apprentice who destroyed textile apparatus in 1779.</li>
                <li><strong>State Response:</strong> An 1811 poster offered a 50 Guineas Reward for information on those "Breaking the Frames."</li>
            </ul>
            <h3>The Case of the Unabomber (Theodore Kaczynski)</h3>
            <p>Between 1978 and 1995, Kaczynski sent increasingly sophisticated bombs to universities and airlines, killing three and injuring dozens.</p>
            <ul>
                <li><strong>The Manifesto:</strong> Titled <em>Industrial Society and Its Future</em>, it was published by The New York Times and The Washington Post in 1995 under threat of further violence.</li>
                <li><strong>Main Argument:</strong> The Industrial Revolution has been a disaster for the human race, destabilizing society and inflicting severe damage on the natural world.</li>
                <li><strong>Revolution Goal:</strong> To overthrow the economic and technological basis of society, not the government.</li>
            </ul>
            <p><strong>Kaczynski’s Three Possibilities for the Future:</strong></p>
            <ol>
                <li><strong>Machine Dependence:</strong> Humans drift into such dependence that we accept all machine decisions because they are "better," eventually losing the capacity to make complex decisions ourselves.</li>
                <li><strong>Elite Elimination:</strong> A tiny elite eliminates the rest of humanity.</li>
                <li><strong>Domesticated Humanity:</strong> A tiny elite engineers a purposeless, harmless humanity, similar to domesticated animals.</li>
            </ol>

            <h2>5. Modern Perspectives: AI and The Future of Work</h2>
            <h3>The New Luddite Challenge (Ray Kurzweil)</h3>
            <ul>
                <li><strong>Higher Level Jobs:</strong> New jobs are increasingly involved with education.</li>
                <li><strong>No Return:</strong> We can't drop technology because there is "too little nature left to return to."</li>
                <li><strong>Merging:</strong> Human competence will eventually be extended by merging with technology.</li>
            </ul>
            <h3>Job Creation vs. Destruction</h3>
            <ul>
                <li><strong>The Trend:</strong> Automation is accelerating. One study shows 400,000 jobs were lost to robots in U.S. factories (1990–2007).</li>
                <li><strong>The COVID-19 Effect:</strong> Companies are replacing humans with machinery faster to avoid workplace infections and lower costs.</li>
                <li><strong>Poll Data:</strong> 41% of workers believe technology could perform more than 60% of their job today.</li>
            </ul>
            <h3>Augmented Intelligence</h3>
            <p>Proposed by David De Cremer and Garry Kasparov, this concept suggests AI should augment human intelligence, not replace it. <strong>Collaborative Nature:</strong> The goal is a workforce where humans and machines work together to improve humanity and well-being.</p>

            <h2>6. Science vs. Scientism</h2>
            <h3>Definitions</h3>
            <ul>
                <li><strong>Science:</strong> An activity seeking to explore the natural world using empirical, quantifiable, and falsifiable methods.</li>
                <li><strong>Scientism:</strong> An exaggerated trust in the efficacy of the methods of natural science applied to all areas of investigation (including philosophy and humanities).</li>
            </ul>
            <h3>Roots of Scientism</h3>
            <ul>
                <li><strong>Scientific Revolution (17th Century):</strong> Figures like Francis Bacon, Rene Descartes, and Galileo Galilei challenged ancient authority.</li>
                <li><strong>Positivism (Auguste Comte):</strong> Argues sociology should only concern itself with verifiable facts observed by the senses.</li>
                <li><strong>The Law of Three Stages:</strong> (1) Theological/Fictitious, (2) Metaphysical/Abstract, (3) Scientific/Positive.</li>
            </ul>
            <h3>C.S. Lewis and the Case Against Scientism</h3>
            <p>Lewis compared the "dark side" of science's progress to magic in three ways:</p>
            <ol>
                <li><strong>Religion:</strong> It can give a sense of meaning.</li>
                <li><strong>Credulity:</strong> People will believe almost anything if it is dressed up in the name of "science."</li>
                <li><strong>Power:</strong> Science can control and manipulate people. Lewis warned that politicians might become puppets of scientists.</li>
            </ol>
            <h3>Problems with Scientism</h3>
            <ul>
                <li><strong>Self-Defeating:</strong> Scientism is a philosophical/epistemological claim, not a scientific one.</li>
                <li><strong>Limits Inquiry:</strong> It narrows the scope of what is considered "rational."</li>
                <li><strong>Reduces Perspective:</strong> It ignores a vast range of worthwhile human activities.</li>
            </ul>
            <h3>"Scientism of Today" Quotes</h3>
            <ul>
                <li><strong>Carl Sagan:</strong> "The cosmos is all that is or ever was or ever will be."</li>
                <li><strong>Bertrand Russell:</strong> "What science cannot discover, mankind cannot know."</li>
                <li><strong>Stephen Hawking:</strong> "Philosophy is dead... Scientists have become the bearers of the torch of discovery."</li>
                <li><strong>E.O. Wilson:</strong> "Having discovered that we are alone, we owe the gods very little."</li>
            </ul>
        `,
        glossary: [
            { term: "Techne", def: "Origin of the word technology; meaning art, craft, or skill." },
            { term: "The Rational Process", def: "Creating means to transform matter, energy, and information for valued ends." },
            { term: "The Set of Means", def: "Tools, devices, systems, methods, and procedures created by technological processes." },
            { term: "The Technological System", def: "The full complex of process, objects, knowledge, developers, users, and worldview." },
            { term: "Luddites", def: "19th-century British weavers who destroyed machinery to protect their livelihoods." },
            { term: "Augmented Intelligence", def: "Concept where AI complements and expands human intelligence rather than replacing it." },
            { term: "Science", def: "Exploring the natural world via empirical, quantifiable, and falsifiable methods." },
            { term: "Scientism", def: "Exaggerated belief that natural science methods apply to all fields of inquiry." },
            { term: "Positivism", def: "Comte's theory that sociology should rely only on sensory, verifiable facts." },
            { term: "Motive", def: "Scientific creativity coupled with human desires driving transformation." },
            { term: "Repeating Groups", def: "Non-atomic data collections eliminated during first stage database styling structures." },
            { term: "Modern Dilemma", def: "The explicit tracking conflict between technological growth and environmental destruction." },
            { term: "Ned Ludd", def: "A potentially fictional textile apprentice claimed to inspire late frame-breaking movements." },
            { term: "Kaczynski Manifesto", def: "The document titled Industrial Society and Its Future tracking tech critiques." },
            { term: "Machine Dependence", def: "A prospective state where humans lose decision capacity via computational over-reliance." }
        ],
        flashcards: [
            { front: "What is the dynamic origin of the word technology?", back: "It comes from 'techne', meaning art, craft, or skill." },
            { front: "What are the three main Technological Revolutions?", back: "Agricultural (8000 BC), Industrial (1700s), and Knowledge (20th Century)." },
            { front: "Who was Ned Ludd?", back: "A likely fictional apprentice/figurehead whom the Luddites named their movement after." },
            { front: "What was the Unabomber's primary ideological goal?", back: "To overthrow the economic and technological basis of society, not the government." },
            { front: "What are Kaczynski's 3 future tracking paths?", back: "Machine Dependence, Elite Elimination, and Domesticated Humanity." },
            { front: "Why does Kurzweil state we cannot abandon technology?", back: "Because there is 'too little nature left to return to'." },
            { front: "What is Auguste Comte's 'Law of Three Stages'?", back: "(1) Theological/Fictitious, (2) Metaphysical/Abstract, (3) Scientific/Positive." },
            { front: "What allowed humans to ascend out of the raw primitive Stone Age?", back: "Superior Intelligence combined with scientific and technological creativity." },
            { front: "What did the British State offer to mitigate Luddite actions in 1811?", back: "A 50 Guineas Reward for information regarding frame breakers." },
            { front: "Who derived the concept of Augmented Intelligence?", back: "David De Cremer and Garry Kasparov." },
            { front: "What did C.S. Lewis equate with the dark side of modern science progress?", back: "Magic, operating via religion, credulity, and raw manipulation power." }
        ],
        quiz: [
            { question: "Which technological revolution began around 8000 BC and led to settled communities?", options: { a: "Knowledge", b: "Industrial", c: "Agricultural", d: "Scientific" }, answer: "c" },
            { question: "Who proposed the concept of Positivism and the Law of Three Stages?", options: { a: "Theodore Kaczynski", b: "C.S. Lewis", c: "Auguste Comte", d: "Ray Kurzweil" }, answer: "c" },
            { question: "The goal of Augmented Intelligence as proposed by De Cremer and Kasparov is a workforce where:", options: { a: "Robots replace human labor completely", b: "Humans and machines work together", c: "Technology is restricted from creation fields", d: "Computers achieve spiritual consciousness" }, answer: "b" },
            { question: "Which figure stated that 'Philosophy is dead' and scientists are the modern torchbearers?", options: { a: "Carl Sagan", b: "Stephen Hawking", c: "Bertrand Russell", d: "E.O. Wilson" }, answer: "b" },
            { question: "The Luddite protests took place during which historical time frame?", options: { a: "1779–1785", b: "1811–1816", c: "1978–1995", d: "1990–2007" }, answer: "b" },
            { question: "What is the primary translation of the root word 'techne'?", options: { a: "Machine logic", b: "Art, craft, or skill", c: "Natural laws", d: "Scientific study" }, answer: "b" },
            { question: "Which way of defining technology emphasizes tools, systems, and procedures?", options: { a: "The Rational Process", b: "The Set of Means", c: "Knowledge base", d: "The Technological System" }, answer: "b" },
            { question: "The full complex of processes, worldview, knowledge, and users defines technology as:", options: { a: "A Subset", b: "A Rational Process", c: "The Technological System", d: "A Set of Means" }, answer: "c" },
            { question: "What element is considered the main catalyst driving the human 'Great Ascent'?", options: { a: "Physical strength", b: "Superior Intelligence", c: "Atmospheric changes", d: "Accidental discovery" }, answer: "b" },
            { question: "The modern dilemma of technology pits the growth of technological systems against:", options: { a: "Economic stability", b: "The destruction of nature", c: "Religious structures", d: "Labor force safety" }, answer: "b" },
            { question: "Which of the following was a societal change during the Agricultural Revolution?", options: { a: "Steam mechanics", b: "Flexible programming", c: "Patriarchy and class structures", d: "Global digitized communications" }, answer: "c" },
            { question: "What labor shift occurred during the 1700s Industrial Revolution?", options: { a: "Workers required highly specialized creative skills", b: "Division of labor made tasks narrower, requiring fewer skills", c: "Manual tracking disappeared completely", d: "Agrarian labor became entirely portable" }, answer: "b" },
            { question: "The Knowledge Revolution is primarily characterized by the emergence of:", options: { a: "Settled communities", b: "Steam engines", c: "Flexible, programmable tools and globalization", d: "Primitive metal smelting" }, answer: "c" },
            { question: "What type of tools did weavers target during the Luddite protests?", options: { a: "Hand looms", b: "Mechanized looms and knitting frames", c: "Computer processors", d: "Agricultural seed drills" }, answer: "b" },
            { question: "What reward did the British state offer in 1811 to track down machine breakers?", options: { a: "10 Guineas", b: "50 Guineas", c: "100 Sovereigns", d: "500 Shillings" }, answer: "b" },
            { question: "The Unabomber's manifesto was titled:", options: { a: "The Law of Three Stages", b: "Industrial Society and Its Future", c: "The Case Against Scientism", d: "The Great Ascent of Machines" }, answer: "b" },
            { question: "What did Kaczynski claim was the ultimate goal of his revolutionary campaign?", options: { a: "To overthrow the federal government", b: "To overthrow the economic and technological basis of society", c: "To ban corporate trade networks", d: "To mandate algorithmic design models" }, answer: "b" },
            { question: "Which future scenario involves humans accepting all automated choices until losing decision capacity?", options: { a: "Elite Elimination", b: "Domesticated Humanity", c: "Machine Dependence", d: "Augmented Systems" }, answer: "c" },
            { question: "Ray Kurzweil states that we cannot return to nature because:", options: { a: "Human biology has modified too much", b: "There is too little nature left to return to", c: "Automated tracking systems block exit routes", d: "International law prohibits rural migration" }, answer: "b" },
            { question: "How many industrial factory jobs were estimated lost to robots in the US from 1990 to 2007?", options: { a: "50,000", b: "150,000", c: "400,000", d: "1,000,000" }, answer: "c" },
            { question: "An exaggerated trust in the methods of natural science applied to all fields of inquiry is called:", options: { a: "Positivism", b: "Empiricism", c: "Scientism", d: "Rationalism" }, answer: "c" },
            { question: "Which thinker argued that sociology must limit itself exclusively to verifiable sensory facts?", options: { a: "C.S. Lewis", b: "Auguste Comte", c: "Carl Sagan", d: "Bertrand Russell" }, answer: "b" },
            { question: "What is the third and final stage of Comte's law of progression?", options: { a: "Theological", b: "Metaphysical", c: "Scientific/Positive", d: "Abstract" }, answer: "c" },
            { question: "C.S. Lewis argued that people believe anything if it is dressed up in the name of science due to:", options: { a: "Spiritual connection", b: "Credulity", c: "Logical mapping", d: "Political enforcement" }, answer: "b" },
            { question: "Scientism is logically considered self-defeating because it is structurally a:", options: { a: "Scientific discovery", b: "Philosophical/epistemological claim", c: "Mathematical proof", d: "Falsifiable field experiment" }, answer: "b" },
            { question: "Who stated that 'Philosophy is dead' and scientists are the modern torchbearers?", options: { a: "Stephen Hawking", b: "Carl Sagan", c: "Bertrand Russell", d: "E.O. Wilson" }, answer: "b" },
            { question: "Who wrote the famous modern perspective quote: 'What science cannot discover, mankind cannot know'?", options: { a: "C.S. Lewis", b: "Auguste Comte", c: "Bertrand Russell", d: "Theodore Kaczynski" }, answer: "c" },
            { question: "According to E.O. Wilson, because we have discovered we are completely alone, we owe the gods:", options: { a: "Absolute devotion", b: "Very little", c: "Everything", d: "Systemic tracking definitions" }, answer: "b" },
            { question: "Which element is NOT included in the five dynamic ways to define technology?", options: { a: "Knowledge", b: "The Set of Means", c: "The Spiritual Domain", d: "The Technological System" }, answer: "c" },
            { question: "What trend was accelerated by companies during COVID-19 to lower costs and avoid workplace infections?", options: { a: "Replacing machinery with human labor", b: "Replacing humans with machinery faster", c: "Abandoning automated sorting systems", d: "Banning remote communication parameters" }, answer: "b" },
            { question: "What percentage of workers surveyed believed technology could run more than 60% of their job today?", options: { a: "15%", b: "41%", c: "60%", d: "85%" }, answer: "b" },
            { question: "The target concept of Augmented Intelligence implies that computing systems should:", options: { a: "Replace human cognitive tracking entirely", b: "Augment human intelligence, not replace it", c: "Be completely banned from commercial spaces", d: "Operate purely without data parameters" }, answer: "b" },
            { question: "Which aspect of technology includes the consideration of design, use, and final disposal?", options: { a: "Background knowledge", b: "The social contexts", c: "Technological products", d: "Ends and intentions" }, answer: "b" },
            { question: "What core requirement did the Agricultural Revolution eliminate regarding human survival components?", options: { a: "The need for specialized tools", b: "The need for portability", c: "Coordinated social systems", d: "Data storage methods" }, answer: "b" },
            { question: "The term 'falsifiable' is a primary criteria used to define which domain?", options: { a: "Scientism", b: "Science", c: "Positivism", d: "Parody updates" }, answer: "b" },
            { question: "Which century matches the period of the major Scientific Revolution led by Bacon, Descartes, and Galileo?", options: { a: "12th Century", b: "15th Century", c: "17th Century", d: "20th Century" }, answer: "c" },
            { question: "What is the second level of progression within Auguste Comte's Law of Three Stages?", options: { a: "Theological", b: "Metaphysical/Abstract", c: "Scientific", d: "Positive" }, answer: "b" },
            { question: "C.S. Lewis warned that modern technological progress could allow politicians to become puppets of:", options: { a: "Weavers", b: "Scientists", c: "Theologians", d: "Labor unions" }, answer: "b" },
            { question: "What quote is directly attributed to the planetary tracking scientist Carl Sagan?", options: { a: "Philosophy is dead", b: "The cosmos is all that is or ever was or ever will be", c: "We owe the gods very little", d: "What science cannot discover, mankind cannot know" }, answer: "b" },
            { question: "What disadvantage did agrarian societies accept when transitioning away from the hunter-gatherer system?", options: { a: "Increased geographic migration needs", b: "More work required to maintain a complex standard of living", c: "Complete loss of mathematical systems", d: "Elimination of class structures" }, answer: "b" },
            { question: "The Unabomber sent his tracking bombs to which two primary targets between 1978 and 1995?", options: { a: "Banks and corporate offices", b: "Universities and airlines", c: "Government courts and military bases", d: "Agricultural sectors and farms" }, answer: "b" },
            { question: "What was the core outcome of Kaczynski's 'Domesticated Humanity' future tracking path?", options: { a: "A tiny elite wipes out everyone else", b: "A tiny elite engineers a purposeless, harmless humanity", c: "Machines are completely destroyed by automated systems", d: "Humans achieve optimal state balance with nature" }, answer: "b" },
            { question: "Which framework argues that technological systems narrow rational paths and eliminate valuable perspectives?", options: { a: "The critique of Scientism", b: "The defense of Positivism", c: "The Set of Means model", d: "The Rational Process index" }, answer: "a" },
            { question: "Who co-authored the model of Augmented Intelligence alongside David De Cremer?", options: { a: "Ray Kurzweil", b: "Garry Kasparov", c: "Stephen Hawking", d: "Francis Bacon" }, answer: "b" },
            { question: "The Luddite protests took place primarily within which nation?", options: { a: "United States", b: "Germany", c: "Great Britain", d: "Spain" }, answer: "c" },
            { question: "What dynamic framework captures the techniques, objects, and resources used by humans to create desirable artifacts?", options: { a: "Scientism indexes", b: "Technological systems", c: "Positivist tracking keys", d: "Falsifiable science structures" }, answer: "b" },
            { question: "What element did C.S. Lewis map as the primary root of magic and modern scientific degradation?", options: { a: "Credulity, Power, and Religion alignment", b: "Loss of labor skill metrics", c: "Apsidal precision deviations", d: "Industrial specialization loops" }, answer: "a" },
            { question: "In the 5 definitions of technology, what defines a specific group of related objects and knowledge?", options: { a: "The Set of Means", b: "Knowledge database", c: "Subset", d: "System architecture" }, answer: "c" },
            { question: "Ray Kurzweil tracks that modern high-level career transformations are increasingly centered within:", options: { a: "Manual textile weaving", b: "Heavy industry engines", c: "Education", d: "Primitive agriculture scaling" }, answer: "c" },
            { question: "What did the legend of Ned Ludd claim he destroyed in the year 1779?", options: { a: "A continuous railway link", b: "A textile apparatus", c: "A steam engine turbine", d: "An automated sorting database" }, answer: "b" }
        ]
    },
    {
        id: "mod2",
        title: "Digital Citizenship & Fake News",
        proper: `
            <h2>I. Digital Citizenship</h2>
            <p><strong>Digital citizenship</strong> refers to the responsible use of technology by anyone who uses computers, the Internet, and digital devices to engage with society on any level.</p>
            <p>A <strong>digital citizen</strong> refers to a person who has the knowledge and skills to effectively use digital technologies to communicate with others, participate in society, and create and consume digital content.</p>

            <h2>II. Science, Technology, and Aesthetics</h2>
            <h3>Defining Aesthetics</h3>
            <ul>
                <li><strong>Aesthetic:</strong> Of or relating to art or beauty.</li>
                <li><strong>Judgment of Aesthetic:</strong> Clearly relies on our ability to discriminate at a sensory level.</li>
            </ul>
            <h3>The Five Senses in Aesthetics</h3>
            <p>Visual (Sight), Olfactory (Smell), Auditory (Hearing), Tactile (Touch), and Gustatory (Taste).</p>
            
            <h3>S&T and its Effect on Aesthetics</h3>
            <p>Improved standards of living through Science and Technology can include more leisure time, better access to recreation, and pleasant experiences. The Aesthetic Experience is about the interaction between the product, consumer, and the environment.</p>
            <p><strong>Food and Aesthetics:</strong> Technology allows for culinary experimentation, such as:</p>
            <ul>
                <li><strong>Mugaritz (Spain):</strong> Voluminous edible bubbles made with berries and beetroot.</li>
                <li><strong>Eleven Madison Park (NYC):</strong> Juxtaposing extravagance (caviar pearls, oyster gelée) with classic French comfort food (vichyssoise).</li>
            </ul>
            <p>Advancements also bring dangers: "the dangers of photo-editing in a social media obsessed world." <em>Reflection:</em> "Stop editing your pictures. What if you go missing? How can we find you if you look like Emma Watson on Facebook and a potato in reality..."</p>

            <h2>III. Dealing with Fake News</h2>
            <h3>Defining the Terms</h3>
            <ul>
                <li><strong>Fake News:</strong> Information that cannot be verified, lacks sources, and is possibly untrue.</li>
                <li><strong>Misinformation:</strong> False or inaccurate information that is mistakenly or inadvertently created or spread; the intent is not to deceive.</li>
                <li><strong>Disinformation:</strong> False information that is deliberately created and spread in order to influence public opinion or obscure the truth.</li>
            </ul>
            <h3>Emerging Technologies</h3>
            <ul>
                <li><strong>Deepfakes:</strong> AI-generated fake videos named because they use deep learning technology (a branch of machine learning that applies neural net simulation to massive data sets).</li>
                <li><strong>F.O.M.O. (Fear Of Missing Out):</strong> The anxiety caused by the fear of missing out on a social event or positive experience heard about through social media. It is characterized by a desire to stay continually connected.</li>
            </ul>

            <h2>IV. 10 Types of Misleading News</h2>
            <table>
                <tr><th>Type</th><th>Description</th></tr>
                <tr><td>Propaganda</td><td>Adopted by governments/corporations to manage attitudes and values; appeals to emotions.</td></tr>
                <tr><td>Clickbait</td><td>Eye-catching, sensational headlines designed to distract and drive ad revenue; often misleading.</td></tr>
                <tr><td>Sponsored Content</td><td>Advertising made to look like editorial content; potential conflict of interest.</td></tr>
                <tr><td>Satire and Parody</td><td>Social commentary or humor; can embarrass people who confuse the content as true. (Satire uses news updates format; Parody plays on vague plausibility).</td></tr>
                <tr><td>Error</td><td>Mistakes made by established news orgs; hurts the brand but usually results in apologies.</td></tr>
                <tr><td>Partisan</td><td>Ideological interpretation of facts; privileges a specific narrative.</td></tr>
                <tr><td>Conspiracy Theory</td><td>Explains complex realities as a response to fear; rejects experts and authority.</td></tr>
                <tr><td>Pseudoscience</td><td>Purveyors of "miracle cures" or climate denial; misrepresents real scientific studies.</td></tr>
                <tr><td>Hoax</td><td>Includes a mix of factual and false content; uses guerrilla marketing like bots.</td></tr>
                <tr><td>Bogus</td><td>Entirely fabricated content spread intentionally to disinform.</td></tr>
            </table>

            <h2>V. How to Spot Fake News</h2>
            <p>To be a better digital citizen, ask these questions before believing or sharing:</p>
            <ol>
                <li><strong>Who published the story?</strong> Look at the design. Fake sites are often graphically simple, unprofessional, or have crudely designed logos.</li>
                <li><strong>Where did the news come from?</strong> Consider the source of the story for you, the reader.</li>
                <li><strong>Check the Source:</strong> Misuse of anonymous sources can indicate a fake story. If a person or document is named, fact-check it. Google quotes to check validity.</li>
                <li><strong>How often do they report?</strong> A news outlet that rarely reports on a specific topic is unlikely to suddenly break a massive scandal in that field.</li>
            </ol>
        `,
        glossary: [
            { term: "Digital Citizenship", def: "The responsible use of technology to engage with society on any level." },
            { term: "Aesthetics", def: "Branch of philosophy/experience relating to art or beauty judged at a sensory level." },
            { term: "Misinformation", def: "False information spread mistakenly; lacking an intent to deceive." },
            { term: "Disinformation", def: "False information deliberately created and spread to deceive or alter opinion." },
            { term: "Deepfakes", def: "AI-generated fake videos powered by deep learning neural network simulations." },
            { term: "Clickbait", def: "Sensationalized headlines built to capture tracking metrics and ad revenue." },
            { term: "F.O.M.O.", def: "Fear Of Missing Out social media anxiety loops." },
            { term: "Propaganda", def: "Emotional content configuration adapted by states or massive conglomerates." },
            { term: "Sponsored Content", def: "Paid advertising disguised entirely as neutral editorial print." },
            { term: "Satire", def: "Humorous exaggeration presenting news updates formatted structurally." }
        ],
        flashcards: [
            { front: "What differentiates misinformation from disinformation?", back: "Intent. Misinformation is an inadvertent mistake; disinformation is deliberate deception." },
            { front: "What is F.O.M.O.?", back: "Fear Of Missing Out: social media-driven anxiety regarding missing out on shared positive experiences." },
            { front: "How does Satire differ from Parody?", back: "Satire uses humor to present news updates; Parody plays on the vague plausibility of the item." },
            { front: "What is a major layout indicator of a fake news site?", back: "Graphically simple, amateur design schemes, or crudely constructed branding logos." },
            { front: "Name the five standard elements evaluated in sensory aesthetics.", back: "Visual (Sight), Olfactory (Smell), Auditory (Hearing), Tactile (Touch), Gustatory (Taste)." }
        ],
        quiz: [
            { question: "False information mistakenly created or spread without intent to deceive is:", options: { a: "Disinformation", b: "Misinformation", c: "Propaganda", d: "Bogus news" }, answer: "b" },
            { question: "AI-generated fake videos utilizing neural net simulations on large data sets are called:", options: { a: "Clickbait", b: "Deepfakes", c: "Hoaxes", d: "Pseudoscience" }, answer: "b" },
            { question: "Which restaurant features culinary aesthetic experiments with voluminous edible bubbles?", options: { a: "Eleven Madison Park", b: "Mugaritz", c: "Emma Watson Bistro", d: "Vichyssoise House" }, answer: "b" },
            { question: "Misleading news adopted by governments or corporations to manage public attitudes is:", options: { a: "Satire", b: "Propaganda", c: "Sponsored Content", d: "Partisan news" }, answer: "b" },
            { question: "What aesthetic sensory term relates to our sense of taste?", options: { a: "Olfactory", b: "Tactile", c: "Gustatory", d: "Auditory" }, answer: "c" },
            { question: "Digital citizenship primarily highlights the responsible use of technology to engage with:", options: { a: "Local databases", b: "Society on any level", c: "Software compilation systems", d: "Corporate structures" }, answer: "b" },
            { question: "A digital citizen must possess the specific knowledge and skills to effectively create, consume, and:", options: { a: "Encrypt security keys", b: "Communicate with others", c: "Ban content servers", d: "Dismantle hardware networks" }, answer: "b" },
            { question: "The critical judgment of aesthetics relies directly on our capacity to discriminate at what level?", options: { a: "Intellectual", b: "Sensory", c: "Spiritual", d: "Algorithmic" }, answer: "b" },
            { question: "Which restaurant combines extreme culinary luxury (caviar, oyster gelée) with French comfort food (vichyssoise)?", options: { a: "Mugaritz", b: "Eleven Madison Park", c: "Sagan Bistro", d: "The Luddite Kitchen" }, answer: "b" },
            { question: "The interaction between the product, consumer, and environment defines what specific concept?", options: { a: "The Aesthetic Experience", b: "The Rational Process", c: "Deep learning simulations", d: "A standard check script" }, answer: "a" },
            { question: "The humorous point of reflection warning that you might look like Emma Watson online but a potato in reality targets:", options: { a: "Network security breaches", b: "The dangers of photo-editing", c: "F.O.M.O. anxieties", d: "Pseudoscience data models" }, answer: "b" },
            { question: "Information that explicitly cannot be verified, completely lacks sources, and is possibly untrue is:", options: { a: "Misinformation", b: "Disinformation", c: "Fake News", d: "Satire content" }, answer: "c" },
            { question: "What branch of machine learning powers deepfake video synthesis using massive neural dataset simulations?", options: { a: "Quantum logic keys", b: "Deep learning technology", c: "Linear data matrices", d: "Basic script parsers" }, answer: "b" },
            { question: "F.O.M.O. is clinically characterized by a psychological desire to stay continuously:", options: { a: "Isolated from networks", b: "Connected", c: "Unverifiable", d: "Anonymous" }, answer: "b" },
            { question: "Which type of misleading news features eye-catching, sensational headlines built primarily to drive ad revenue?", options: { a: "Propaganda", b: "Clickbait", c: "Sponsored Content", d: "Conspiracy Theory" }, answer: "b" },
            { question: "Advertising deliberately constructed to pass visually as unbiased editorial content is categorized as:", options: { a: "Clickbait", b: "Sponsored Content", c: "Pseudoscience", d: "Bogus news" }, answer: "b" },
            { question: "News errors made by established, reputable media organizations typically result in:", options: { a: "Complete network shutdowns", b: "Systemic state investigations", c: "Public apologies", d: "Conversion to satire updates" }, answer: "c" },
            { question: "Which misleading news type builds ideological interpretations of facts to privilege a specific narrative?", options: { a: "Clickbait", b: "Partisan", c: "Hoax", d: "Error updates" }, answer: "b" },
            { question: "Conspiracy theories typically attempt to explain highly complex realities as a direct response to:", options: { a: "Data optimization needs", b: "Fear", c: "Scientific consensus tracking", d: "Algorithmic safety keys" }, answer: "b" },
            { question: "Purveyors of 'miracle cures' or climate change denial channels fall under which news classification?", options: { a: "Satire", b: "Pseudoscience", c: "Sponsored Content", d: "Parody metrics" }, answer: "b" },
            { question: "A news item featuring an intentional mix of factual and false content propagated via bots is a:", options: { a: "Error", b: "Hoax", c: "Satire", d: "Parody layout" }, answer: "b" },
            { question: "Entirely fabricated content spread intentionally for the sole purpose of tracking disinformation paths is:", options: { a: "Misinformation", b: "Bogus", c: "Satire", d: "Error" }, answer: "b" },
            { question: "Which misleading news technique plays specifically on the 'vague plausibility' of the story item?", options: { a: "Satire", b: "Parody", c: "Propaganda", d: "Clickbait" }, answer: "b" },
            { question: "When identifying fake news web spaces, their graphic layouts often appear uniquely:", options: { a: "Highly complex and multi-layered", b: "Simple, amateurish, or featuring crudely designed logos", c: "Protected by military encryption layers", d: "Free of any advertising components" }, answer: "b" },
            { question: "What practice regarding journalistic documentation is a red flag for a fake news item?", options: { a: "Using named experts with open profiles", b: "The systemic misuse of anonymous sources", c: "Cross-referencing global database networks", d: "Including direct verifiable quotes" }, answer: "b" },
            { question: "If a suspected fake quote is named, what is the best digital verification strategy?", options: { a: "Share it to check friends reactions", b: "Google the text quote to see if it appears on reputable sites", c: "Delete your web browser cache instantly", d: "Assume it is automatically correct" }, answer: "b" },
            { question: "Why is a news outlet unlikely to suddenly break a massive, earth-shattering scandal in a field they rarely report on?", options: { a: "They lack automated printing presses", b: "It violates their typical structural reporting patterns", c: "The government strictly blocks odd fields", d: "Algorithms prioritize local weather indices" }, answer: "b" },
            { question: "According to data summaries, what is the primary structural reason humans routinely consume fake news structures?", options: { a: "We lack modern sorting computers", b: "We simply do not pay enough attention", c: "Fake news uses encrypted code structures", d: "State educational portals require it" }, answer: "b" },
            { question: "What vital capacity transforms an ordinary web user into a truly resilient, protected digital citizen?", options: { a: "Rapid hardware assembly speed", b: "Systemic discernment", c: "Frequent password resets", d: "High social media follower counts" }, answer: "b" },
            { question: "Which aesthetic sensory channel relates explicitly to our sense of smell?", options: { a: "Visual", b: "Olfactory", c: "Auditory", d: "Tactile" }, answer: "b" },
            { question: "Which aesthetic sensory channel relates explicitly to our sense of hearing?", options: { a: "Visual", b: "Olfactory", c: "Auditory", d: "Tactile" }, answer: "c" },
            { question: "Which aesthetic sensory channel relates explicitly to our sense of touch?", options: { a: "Visual", b: "Olfactory", c: "Auditory", d: "Tactile" }, answer: "d" },
            { question: "Mugaritz restaurant is situated within which global nation?", options: { a: "United States", b: "Spain", c: "France", d: "Germany" }, answer: "b" },
            { question: "Eleven Madison Park restaurant is situated within which urban location?", options: { a: "Madrid", b: "Paris", c: "New York City (NYC)", d: "Berlin" }, answer: "c" },
            { question: "What specific element does Eleven Madison Park juxtapose with French comfort food?", options: { a: "Beetroot bubbles", b: "Extravagance like caviar pearls and oyster gelée", c: "Methane gas profiles", d: "Luddite farm tools" }, answer: "b" },
            { question: "Which character is named in the social media photo-editing point of reflection?", options: { a: "Ned Ludd", b: "Theodore Kaczynski", c: "Emma Watson", d: "Ray Kurzweil" }, answer: "c" },
            { question: "If the intent behind spreading false information is completely clean of any desire to deceive, it is strictly:", options: { a: "Disinformation", b: "Misinformation", c: "Bogus news", d: "Propaganda" }, answer: "b" },
            { question: "Deep learning technology is fundamentally an advanced development branch of:", options: { a: "Mechanical engine assembly", b: "Machine learning and neural net simulations", c: "Agricultural resource distribution", d: "Simple text database compilation" }, answer: "b" },
            { question: "What does the letter 'O' stand for in the acronym F.O.M.O.?", options: { a: "Optimal", b: "Out", c: "Over", d: "Orientation" }, answer: "b" },
            { question: "Which misleading news type primarily structures its delivery to capture emotional human appeals?", options: { a: "Error updates", b: "Propaganda", c: "Pseudoscience data", d: "Parody templates" }, answer: "b" },
            { question: "What is the primary driving target behind Clickbait news headers?", options: { a: "Scientific education scaling", b: "Ad revenue capture", c: "Data dictionary compilation", d: "Historical accuracy archiving" }, answer: "b" },
            { question: "A news item detailing a miracle cure that completely alters real scientific study conclusions is:", options: { a: "Satire", b: "Pseudoscience", c: "Partisan", d: "A standard error" }, answer: "b" },
            { question: "The use of guerrilla marketing techniques and automated bots to spread false stories tracks as a:", options: { a: "Satire layout", b: "Hoax", c: "Reputable update", d: "Baseline error" }, answer: "b" },
            { question: "Which option correctly matches a type of news that uses humor to deliver structural system updates?", options: { a: "Propaganda", b: "Satire", c: "Bogus news", d: "Pseudoscience" }, answer: "b" },
            { question: "What verification action should be taken if a specific primary document is named in an article?", options: { a: "Ignore the document text", b: "Fact-check the named document directly", c: "Share the article link immediately", d: "Assume the source is fake" }, answer: "b" },
            { question: "An amateur layout scheme with an unprofessional logo on a news site is an indicator of:", options: { a: "High security data protection", b: "A fake news publisher profile", c: "An academic review script", d: "A standard corporate database" }, answer: "b" },
            { question: "What effect does consumption of fake news have on a digital citizen's baseline life parameters?", options: { a: "It has zero structural impact", b: "It affects our lives in negative ways", c: "It automatically optimizes data skills", d: "It balances natural environmental systems" }, answer: "b" },
            { question: "The five senses play a foundational critical role in establishing judgments within which domain?", options: { a: "Relational algebra", b: "Aesthetics", c: "Subnet masking indices", d: "CLI command parameters" }, answer: "b" },
            { question: "Which type of misleading news involves a conflict of interest because advertising looks like editorial content?", options: { a: "Clickbait", b: "Sponsored Content", c: "Conspiracy Theory", d: "Satire" }, answer: "b" },
            { question: "The format of standard news updates is used as a vehicle for humor within which category?", options: { a: "Parody", b: "Satire", c: "Error", d: "Bogus" }, answer: "b" }
        ]
    },
    {
        id: "mod3",
        title: "Biodiversity",
        proper: `
            <h2>I. Terms to Remember</h2>
            <ul>
                <li><strong>SPECIES:</strong> One of the most fundamental units in biology. On the one hand, it is a basic populational and evolutionary unit.</li>
                <li><strong>ECOSYSTEM:</strong> A geographic area where plants, animals, and other organisms, as well as weather and landscape, work together to form a bubble of life. Ecosystems contain biotic (living) parts, as well as abiotic factors (nonliving parts).</li>
                <li><strong>GENES:</strong> The functional unit of inheritance controlling the transmission and expression of one or more traits.</li>
                <li><strong>WILDLIFE:</strong> Organisms living in a natural environment.</li>
                <li><strong>ETYMOLOGY:</strong> BIO (Life) + DIVERSITY (Variation) = Variety of life forms on Earth and the essential interdependence of all living things.</li>
            </ul>

            <h2>II. Formal Definitions of Biodiversity</h2>
            <p><strong>Convention of Biological Diversity (1992):</strong> "The variability among living organisms from all sources including inter alia, terrestrial, marine and other aquatic ecosystems and the ecological complexes of which the area- part - this included diversity within species, between species, and of ecosystem."</p>
            <p><strong>International Union for the Conservation of Nature (IUCN) - 1998:</strong> "The variety and variability of species of their population, the variety of species of their life forms, the diversity of the complex association with species with their interaction and their ecological process which influences perform."</p>

            <h2>III. Levels of Biodiversity</h2>
            <ul>
                <li><strong>GENETIC DIVERSITY:</strong> Refers to the variation of genes within the species. This constitutes distinct populations of the same species, genetic variation within a population, or varieties within a species.</li>
                <li><strong>SPECIES DIVERSITY:</strong> Refers to the variety of species within a region. Such diversity can be measured on the basis of the number of species in a region.</li>
                <li><strong>ECOSYSTEM DIVERSITY:</strong> The intricate network of different species present in a local ecosystem and the dynamic interplay between them.</li>
            </ul>

            <h2>IV. Value Matrix of Biodiversity</h2>
            <p><strong>CONSUMPTIVE VALUE:</strong> Food/Drink, Fuel, Medicine, Better crop varieties, Industrial materials.</p>
            <p><strong>NON-CONSUMPTIVE VALUE:</strong> Recreation, Education, Research, Traditional, Economical.</p>

            <h2>V. Biodiversity Ecological Services</h2>
            <p>Balance of nature, Biological productivity, Regulation of climate, Degradation of waste, Cleaning of air and water, Cycling nutrients, Control of potential pest and disease-causing species, Detoxification of soil and sediments, Stabilization of land against erosion, Carbon sequestration and global climate change, Maintenance of soil fertility.</p>

            <h2>VI. Megadiverse Regions & Hotspots</h2>
            <p><strong>The 17 Megadiverse Countries:</strong> Recognized in July 2000 by the World Conservation Monitoring Centre (WCMC). Together, these 17 countries harbor more than 70% of the earth's species: United States of America (USA), Mexico, Colombia, Ecuador, Peru, Venezuela, Democratic Republic of the Congo (DRC), South Africa, Madagascar, India, China, Malaysia, Indonesia, Philippines, Papua New Guinea, Australia, Brazil.</p>
            <p><strong>Biodiversity Hotspots:</strong> It is estimated that 50,000 endemic plants (comprising 20% of global plant life) occur in only 18 'hot spots' in the world. Countries holding a relatively large proportion of these hotspots are referred to as 'mega-diversity nations'.</p>

            <h2>VII. Global Species Diversity (Described Species Quantities)</h2>
            <p>Source: 'Conserving the World's Biological Diversity WRI, IUCN, CI, WWF-US, The World Bank.'</p>
            <ul>
                <li>Bacteria and blue-green algae: 4,760</li>
                <li>Fungi: 46,983</li>
                <li>Algae: 26,900</li>
                <li>Bryophytes (Mosses and Liverworts): 17,000 (WCMC, 1988)</li>
                <li>Gymnosperms (Conifers): 750 (Reven et al., 1986)</li>
                <li>Angiosperms (Flowering plants): 250,000 (Reven et al., 1986)</li>
                <li>Protozoans: 30,800 | Sponges: 5,000 | Corals and Jellyfish: 9,000</li>
                <li>Roundworms and earthworms: 24,000 | Crustaceans: 38,000 | Insects: 751,000</li>
                <li>Other arthropods and Invertebrates: 132,461 | Molluscs: 50,000 | Starfish: 6,100</li>
                <li>Fishes (Teleosts): 19,056 | Amphibians: 4,184 | Reptiles: 6,300 | Birds: 9,198 | Mammals: 4,170</li>
                <li><strong>TOTAL DESCRIBED SPECIES: 1,435,662 SPECIES</strong></li>
            </ul>

            <h2>VIII. The Philippines as a Megadiverse Nation & Fun Facts</h2>
            <p><strong>Luzon Island:</strong> A 20-year study published in 2016 reported that Luzon has the world's highest concentration of unique mammal species. <strong>Mt. Makiling:</strong> Contains more tree species than the entire continental United States.</p>
            <p><strong>Endemicity Rankings:</strong> 2nd in butterfly species endemicity (352/895), 5th in mammalian endemicity (120/183; 65%), 8th in reptilian species endemicity (170/258; 66%). There are 171 species of amphibians, 78% of which are endemics. Out of 54 world mangrove species, 40 are found in the PH. 500 of the 800+ known coral species are found here. The Philippine Eagle is the world's largest eagle.</p>
            <p><strong>Unique Featured Species:</strong> <em>Aerides upcmae</em> (UP College of Medicine orchid), <em>Velifer hypselopterus</em> (Anilao photographic record), <em>Harpactes ardens</em> (real-life "Ibong Adarna"), Ultra-Rare South Philippine Kingfisher.</p>

            <h2>IX. Geographical Patterns of Biodiversity</h2>
            <p><strong>Latitudinal Gradient:</strong> Species diversity decreases moving away from the equator towards the poles. Tropics (23.5° N to 23.5° S) harbor significantly more species due to undisturbed speciation time, climate consistency, and solar energy availability.</p>
            <p><strong>Species-Area Relationships:</strong> Observed by Alexander von Humboldt. Within a region, species richness increases with increasing explored area up to a limit. Formulations: $S = CA^{Z}$ and $\log S = \log C + Z \log A$. On a log scale, the relationship is linear. For very large areas like continents, the slope is much steeper (Z values = 0.6 to 1.2).</p>

            <h2>X. Core Causes of Biodiversity Loss</h2>
            <p><strong>Habitat loss and fragmentation:</strong> The most important cause driving animals and plants to extinction. <strong>Alien-species Invasion:</strong> Non-native species turn invasive. <strong>Overexploitation:</strong> Human "greed" turning away from basic "need." <strong>Co-extinctions:</strong> Obligatory associated species go extinct when hosts die off.</p>

            <h2>XI. Specific Matrices of Threat Categories</h2>
            <ul>
                <li><strong>DEVELOPMENT PRESSURE:</strong> Construction, Forest-based industries, Hydel/Irrigation projects, Mining, Oil drilling, Pollution, Resource extraction, Road & Transport.</li>
                <li><strong>EXPLOITATION:</strong> Collections by institutions, revenue exploitation, Firewood collection, Hunting, Poaching.</li>
                <li><strong>ENCROACHMENT:</strong> Fishery, Grazing, Agriculture, Forest village expansion, New settlements.</li>
                <li><strong>HUMAN-INDUCED DISASTERS:</strong> Shifting cultivation, Floods, Major oil spills, Epidemics, Forest fires.</li>
                <li><strong>RESOURCE MANAGEMENT (NATURAL):</strong> Genetic uniformity, Inadequate water/food, Exotic species, Predation.</li>
                <li><strong>HUMAN RESOURCE MANAGEMENT:</strong> Dilution of traditional values, Human harassment, Lifestyle, Lack of effective management.</li>
                <li><strong>POLITICAL & POLICY ISSUES:</strong> Legal status change, Civil unrest, Intercommunity conflict, Military activities.</li>
            </ul>

            <h2>XII. In-Depth Threat Drivers & Statistical Indicators</h2>
            <p><strong>Climate Change Threat:</strong> IPCC predicts up to 50% of Asian biodiversity is at risk. 88% of coral reefs may be lost in the next 30 years. 20%–30% of global species face high extinction risks by year 2100 if temperatures exceed 2–3°C.</p>
            <p><strong>Deforestation Threat:</strong> 3 million hectares of peatland burned over the past decade in Asia. Primary Forest Loss in the Ph (2002 to 2020) hit 151kha, a 3.3% decrease. Palawan suffered the most loss at 163kha. High-loss regions: Agusan del Sur (116kha), Zamboanga del Norte (59.7kha). Ph gained 273kha of tree cover from 2001 to 2012.</p>
            <p><strong>Invasive Alien Species (IAS) Threat:</strong> Global damage costs run around USD 1.4 trillion per annum. Notable Examples: Milkweed, Lantana camara, Janitor Fish, Golden Apple Snail, Cane Toads (famously mistakenly released in a Quezon City barangay estero in 2018-2019 under anti-dengue campaigns).</p>
            <p><strong>Illegal Wildlife Trade Threat:</strong> Valued at USD 10 to 20 billion. In the Ph, 6,894 pangolins were seized between 2018-2019, revealing a troubling nine-fold increase in trafficking over two decades.</p>

            <h2>XIII. Categories of Threatened Species (IUCN Definitions)</h2>
            <p><strong>ENDANGERED:</strong> Taxa in danger of extinction whose survival is unlikely if causal factors continue operating. Example: Philippine freshwater crocodile (<em>Crocodylus mindorensis</em>).</p>
            <p><strong>VULNERABLE:</strong> Taxa likely to move into endangered category near future if factors continue. Example: Philippine porcupine (<em>Hystrix pumila</em>).</p>
            <p><strong>RARE:</strong> Small world populations not currently endangered but at risk. Example: <em>Rauvolfia serpentina</em>.</p>
            <p><strong>THREATENED:</strong> Overarching term covering Endangered, Vulnerable, or Rare. Other examples: Philippine mountain rat snake, Palawan monitor lizard, Facundo's derby spider.</p>

            <h2>XIV. Recent Issues in Philippine Biodiversity Depletion</h2>
            <p><strong>Mangrove Forests:</strong> Only 149,000 hectares remain out of 450,000 hectares in 1918. <strong>Wetlands:</strong> More than half of international importance wetlands are threatened. <strong>Forests:</strong> Total forest cover dropped from 17 million hectares in 1935 to only six million hectares today.</p>

            <h2>XV. Philosophical Rationales for Conservation</h2>
            <p><strong>NARROWLY UTILITARIAN:</strong> Direct economic benefits (25% of commercial drugs are plant-derived).</p>
            <p><strong>BROADLY UTILITARIAN:</strong> Ecosystem services (Amazon forest produces 20% of total oxygen; pollination services).</p>
            <p><strong>ETHICAL ARGUMENT:</strong> What humans owe to the millions of species with whom we share the planet.</p>

            <h2>XVI. Conservation Methodologies</h2>
            <p><strong>IN-SITU (On-site):</strong> Biosphere Reserves, National Parks, Wildlife Sanctuaries, Sacred Forests.</p>
            <p><strong>EX-SITU (Off-site):</strong> Botanical Gardens, Zoos, Seed/Pollen Banks, Gene Banks, Tissue Culture.</p>
        `,
        glossary: [
            { term: "Species", def: "A basic populational and evolutionary unit in biology." },
            { term: "Ecosystem", def: "A geographic boundary where biotic and abiotic elements form a bubble of life." },
            { term: "Genes", def: "The functional unit of inheritance controlling trait expression." },
            { term: "Endemic", def: "Species strictly unique to a defined geographic location." },
            { term: "Latitudinal Gradient", def: "Biogeographical pattern where biodiversity peaks at the tropics and drops toward the poles." },
            { term: "Co-extinction", def: "The obligatory loss of associated species following a host extinction event." },
            { term: "In-Situ", def: "Conservation actions executed directly within an organism's natural habitat." },
            { term: "Ex-Situ", def: "Conservation actions executed outside natural boundaries (e.g., repositories, zoos)." },
            { term: "Consumptive Value", def: "Direct utilization benefits such as food, fuel, or medicinal extraction rules." },
            { term: "Biodiversity Hotspot", def: "Regions containing high volumes of endemic plants but facing severe ecosystem threats." }
        ],
        flashcards: [
            { front: "What are the three core levels of biodiversity?", back: "Genetic Diversity, Species Diversity, and Ecosystem Diversity." },
            { front: "What unique accolade does Luzon hold?", back: "The world's highest concentration of unique mammal species (as of 2016 report)." },
            { front: "Who derived the mathematical Species-Area Relationship?", back: "German naturalist Alexander von Humboldt." },
            { front: "What is the primary driver of modern species extinctions?", back: "Habitat Loss and Fragmentation." },
            { front: "Classify the Philippine Freshwater Crocodile threat level.", back: "Endangered." },
            { front: "Classify Seed/Pollen Banks under conservation types.", back: "Ex-Situ Conservation." },
            { front: "What is the overarching term used for species flagged as Endangered, Vulnerable, or Rare?", back: "Threatened." }
        ],
        quiz: [
            { question: "Which ecological pattern asserts that biodiversity drops as you move towards the poles?", options: { a: "Species-Area Relationship", b: "Latitudinal Gradient", c: "Co-extinction mapping", d: "In-Situ tracking" }, answer: "b" },
            { question: "The mathematical formula log S = log C + Z log A models which concept?", options: { a: "Genetic diversity flux", b: "Species-Area Relationship", c: "Ecosystem service value", d: "Deforestation rates" }, answer: "b" },
            { question: "Which threat category applies to taxa whose survival is unlikely if modern causal threat factors continue?", options: { a: "Rare", b: "Vulnerable", c: "Endangered", d: "Ex-Situ status" }, answer: "c" },
            { question: "Zoos, Botanical Gardens, and Gene Banks are categorized as what type of conservation?", options: { a: "In-Situ", b: "Ex-Situ", c: "Sacred Forest", d: "Biotic reserve" }, answer: "b" },
            { question: "Which invasive alien species runs rampant in the Philippines, disrupting aquatic structures?", options: { a: "Philippine Eagle", b: "Janitor Fish", c: "Aerides upcmae", d: "Derby Spider" }, answer: "b" },
            { question: "One of the most fundamental populational and evolutionary units in biology is the:", options: { a: "Ecosystem", b: "Species", c: "Genes", d: "Wildlife" }, answer: "b" },
            { question: "The abiotic component of an ecosystem refers to which structural factor?", options: { a: "Plants", b: "Animals", c: "Nonliving parts landscape and weather", d: "Bacteria" }, answer: "c" },
            { question: "What serves as the functional unit of inheritance controlling the expression of traits?", options: { a: "Species", b: "Ecosystem", c: "Genes", d: "Wildlife" }, answer: "c" },
            { question: "The Convention of Biological Diversity framework was signed in which year?", options: { a: "1988", b: "1992", c: "1998", d: "2000" }, answer: "b" },
            { question: "Variation of genes directly within a single species constitutes which tier of diversity?", options: { a: "Species Diversity", b: "Genetic Diversity", c: "Ecosystem Diversity", d: "Latitudinal Gradient" }, answer: "b" },
            { question: "The variety of unique species across a specific target region defines:", options: { a: "Genetic Diversity", b: "Species Diversity", c: "Ecosystem Diversity", d: "Consumptive Value" }, answer: "b" },
            { question: "Which of the following is categorized as a direct Consumptive Value of biodiversity resources?", options: { a: "Recreation", b: "Education", c: "Food/Drink and Fuel", d: "Research validations" }, answer: "c" },
            { question: "Recreation, education, and research tracking fall under which value column?", options: { a: "Consumptive Value", b: "Non-Consumptive Value", c: "Ecological Services", d: "Hot Spot indicators" }, answer: "b" },
            { question: "Which process is a vital Ecological Service performed by complex biodiversity networks?", options: { a: "Fossil fuel mining", b: "Carbon sequestration and climate regulation", c: "Photo-editing compilation", d: "Surrogate key optimization" }, answer: "b" },
            { question: "How many countries were recognized as megadiverse nations in July 2000?", options: { a: "5", b: "12", c: "17", d: "25" }, answer: "c" },
            { question: "What minimum percentage of total global species do the 17 megadiverse nations harbor?", options: { a: "50%", b: "60%", c: "70%", d: "90%" }, answer: "c" },
            { question: "Biodiversity Hot Spots contain an estimated 50,000 endemic plants, which comprises what percentage of global plant life?", options: { a: "10%", b: "20%", c: "35%", d: "50%" }, answer: "b" },
            { question: "Which island was reported in 2016 to have the world's absolute highest concentration of unique mammal species?", options: { a: "Palawan", b: "Mindanao", c: "Luzon", d: "Panay" }, answer: "c" },
            { question: "The elusive orchid Aerides upcmae was named in honor of which institution?", options: { a: "UP Diliman Engineering", b: "UP College of Medicine", c: "Bicol University", d: "Bureau of Fire Protection" }, answer: "b" },
            { question: "Harpactes ardens bird is metaphorically celebrated as the real-life counterpart of:", options: { a: "Philippine Eagle", b: "Ibong Adarna", c: "Kingfisher", d: "Derby Spider" }, answer: "b" },
            { question: "Which Philippine forest space contains more tree species than the entire continental United States?", options: { a: "Palawan Reserve", b: "Mt. Makiling", c: "Anilao Reef", d: "Luzon Highlands" }, answer: "b" },
            { question: "The Philippines tracks at what global rank position for endemicity of Butterfly species?", options: { a: "#1", b: "#2", c: "#5", d: "#8" }, answer: "b" },
            { question: "The Philippines tracks at what global rank position for endemicity of Mammalian species?", options: { a: "#2", b: "#3", c: "#5", d: "#8" }, answer: "c" },
            { question: "Out of the 54 mangrove species existing worldwide, how many are found inside the Philippines?", options: { a: "12", b: "25", c: "40", d: "54" }, answer: "c" },
            { question: "Out of the 800+ known global coral species, how many are present in Philippine waters?", options: { a: "100", b: "300", c: "500", d: "750" }, answer: "c" },
            { question: "What biogeographical law states that species diversity decreases as you move away from the equator?", options: { a: "Species-Area relationship", b: "Latitudinal Gradient", c: "Co-extinction tracking", d: "In-Situ configuration" }, answer: "b" },
            { question: "Who mathematically derived and formulated the systemic Species-Area Relationships?", options: { a: "Auguste Comte", b: "Alexander von Humboldt", c: "C.S. Lewis", d: "David De Cremer" }, answer: "b" },
            { question: "On a log scale graph, the relationship between explored area and species richness turns:", options: { a: "Exponential", b: "Linear", c: "Parabolic", d: "Unpredictable" }, answer: "b" },
            { question: "What is categorized as the primary, most devastating cause of modern biodiversity loss and species extinction?", options: { a: "Alien-species invasion", b: "Habitat Loss and Fragmentation", c: "Overexploitation", d: "Co-extinctions" }, answer: "b" },
            { question: "When human resource tracking shifts aggressively from 'need' to 'greed', it maps to:", options: { a: "Habitat optimization", b: "Overexploitation", c: "Alien invasion", d: "Ex-Situ conservation" }, answer: "b" },
            { question: "What phenomenon causes co-extinctions to systematically manifest inside an ecosystem?", options: { a: "Introduction of exotic species", b: "Extinction of an obligate associated host species", c: "Rapid latitudinal climate stabilization", d: "Low consumptive utility tracking" }, answer: "b" },
            { question: "Which region in the Philippines suffered the absolute top volume of primary forest loss between 2002 and 2020?", options: { a: "Luzon", b: "Bicol", c: "Palawan", d: "Mindanao" }, answer: "c" },
            { question: "The Golden Apple Snail and Janitor Fish are standard environmental examples of:", options: { a: "Endemic protected taxa", b: "Invasive Alien Species (IAS)", c: "In-Situ conservation success", d: "Rare consumptive values" }, answer: "b" },
            { question: "The baseline global economic damage cost driven by Invasive Alien Species tracks at around:", options: { a: "USD 1.4 billion/year", b: "USD 10 billion/year", c: "USD 1.4 trillion/year", d: "USD 20 trillion/year" }, answer: "c" },
            { question: "Taxa whose world numbers are reduced to a critical level and face survival failure if causal threat factors continue are:", options: { a: "Vulnerable", b: "Rare", c: "Endangered", d: "Ex-Situ units" }, answer: "c" },
            { question: "The Philippine Porcupine is structurally classified under which threat designation row?", options: { a: "Endangered", b: "Vulnerable", c: "Rare", d: "Extinct" }, answer: "b" },
            { question: "What general umbrella term encompasses any species tracking as Endangered, Vulnerable, or Rare?", options: { a: "Endemic", b: "Threatened", c: "Megadiverse", d: "Abiotic" }, answer: "b" },
            { question: "Philippine forest coverage decreased drastically from 17 million hectares in 1935 down to how many million hectares today?", options: { a: "12 million", b: "10 million", c: "6 million", d: "2 million" }, answer: "c" },
            { question: "Deriving direct economic benefits from plants for pharmaceutical drug production maps to which argument?", options: { a: "Narrowly Utilitarian", b: "Broadly Utilitarian", c: "Ethical Argument", d: "Aesthetic judgment" }, answer: "a" },
            { question: "The fact that the Amazon forest produces 20% of Earth's oxygen supports which conservation argument?", options: { a: "Narrowly Utilitarian", b: "Broadly Utilitarian", c: "Ethical Argument", d: "Consumptive layout" }, answer: "b" },
            { question: "What strategic action defines the baseline approach of In-Situ conservation?", options: { a: "Moving targets to botanical gardens", b: "On-site protection within natural environments", c: "Cryogenic gene bank storage", d: "Dismantling regional ecosystems" }, answer: "b" },
            { question: "Which of the following setups tracks explicitly as an Ex-Situ conservation strategy?", options: { a: "National Parks", b: "Wildlife Sanctuaries", c: "Seed/Pollen and Gene Banks", d: "Biosphere Reserves" }, answer: "c" },
            { question: "What component is counted under the functional unit of inheritance controlling genetic traits?", options: { a: "Species richness count", b: "Genes", c: "Abiotic factors", d: "Hot spot boundaries" }, answer: "b" },
            { question: "The mathematical value slope Z for extremely large continental spatial areas ranges within:", options: { a: "0.1 to 0.2", b: "0.6 to 1.2", c: "2.0 to 5.0", d: "10 to 20" }, answer: "b" },
            { question: "What unique reptile is explicitly tracked as an Endangered species within the provided Philippine records?", options: { a: "Palawan monitor lizard", b: "Philippine freshwater crocodile", c: "Derby spider", d: "Cane toad" }, answer: "b" },
            { question: "What percentage of modern medical drugs are directly derived from rich plant resources?", options: { a: "5%", b: "10%", c: "25%", d: "60%" }, answer: "c" },
            { question: "How many animal units are estimated hunted globally for bushmeat markets based on the wildlife trade records?", options: { a: "1 million", b: "10 million", c: "Over 100 million", d: "500 million" }, answer: "c" },
            { question: "The illegal wildlife trade holds an estimated baseline market value tracked at:", options: { a: "USD 1 to 2 billion", b: "USD 5 to 8 billion", c: "USD 10 to 20 billion", d: "USD 100 billion" }, answer: "c" },
            { question: "What unique floral species was tracked photographically with its only record shot within Anilao?", options: { a: "Aerides upcmae", b: "Velifer hypselopterus", c: "Lantana camara", d: "Humid primary orchid" }, answer: "b" },
            { question: "Biosphere reserves and sacred forests fall explicitly under which method column?", options: { a: "Ex-Situ on-site", b: "In-Situ on-site", c: "Ex-Situ off-site", d: "In-Situ off-site" }, answer: "b" }
        ]
    },
    {
        id: "mod4",
        title: "Climate Change",
        proper: `
            <h2>I. Core Definitions</h2>
            <p><strong>Climate Change:</strong> Refers to a change in the state of the climate identified by changes in the mean and/or variability of its properties that persists for an extended period, typically decades or longer.</p>
            <p><strong>Greenhouse Effect:</strong> The natural warming of the Earth resulting from gases in the atmosphere trapping heat from the sun that would otherwise escape into space.</p>

            <h2>II. Theories on Climate Change</h2>
            <h3>1. Milankovitch Theory</h3>
            <p>Cyclical variations in three elements of Earth-sun geometry combine to produce variations in solar energy reaching Earth.</p>
            <table>
                <tr><th>Element</th><th>Description</th><th>Cycle Length</th><th>Impact</th></tr>
                <tr><td>Orbital Eccentricity</td><td>Change in the shape of Earth's orbit from nearly circular to slightly elliptical.</td><td>100,000 years</td><td>High eccentricity = more solar radiation and increased temperature.</td></tr>
                <tr><td>Axial Inclination (Tilt)</td><td>Variation in the angle of Earth's tilt (currently 23.5°, varies between 22.1° and 24.5°).</td><td>41,000 years</td><td>Affects seasonal intensity. Less tilt = warmer winters/cooler summers.</td></tr>
                <tr><td>Axial Precession (Wobble)</td><td>The "wobble" of Earth’s axis of rotation.</td><td>26,000 years</td><td>Changes seasonal timing and target North star.</td></tr>
            </table>
            <p><strong>Apsidal Precession:</strong> Earth's entire orbital ellipse wobbles irregularly due to structural gravitational interactions with Jupiter and Saturn.</p>

            <h3>2. Sunspot Cycle</h3>
            <p>Sunspots follow an 11-year cycle of waxing and waning. Earth's temperatures rise with increased solar activity and fall with decreased activity.</p>
            <p><strong>Maunder Minimum (1645–1715):</strong> A period of deep solar inactivity (very few sunspots) corresponding historically with the "Little Ice Age".</p>

            <h2>III. The Math of Planetary Temperature</h2>
            <p>The Emission Temperature (T_earth) is the blackbody temperature required to achieve global energy balance:</p>
            <p><strong>T_earth = [ (S_0 / 4) * (1 - alpha_p) / sigma ]^(1/4)</strong></p>
            <ul>
                <li>Calculated Blackbody Temperature = 255 K (-18°C).</li>
                <li>Observed global mean surface temperature = 288 K (~+15°C).</li>
                <li>The 33°C discrepancy is explained entirely by the insulation of the Greenhouse Effect.</li>
            </ul>

            <h2>IV. Greenhouse Gases (GHGs)</h2>
            <ul>
                <li><strong>Water Vapor (H2O):</strong> Accounts for the largest share of the natural greenhouse effect (66–85%). It blocks heat from escaping, causing more evaporation (positive feedback loop).</li>
                <li><strong>Carbon Dioxide (CO2):</strong> Released primarily by burning fossil fuels; the most important contributor to human-caused global warming.</li>
                <li><strong>Methane (CH4):</strong> Released from wetlands, rice growing, cattle, and fossil fuel mining. It traps a high level of heat and is the 2nd most important human-caused GHG.</li>
                <li><strong>Ozone (O3):</strong> In the upper atmosphere, it protects from radiation; close to the ground, it acts as a GHG and is formed by burning gas.</li>
                <li><strong>Nitrous Oxide (N2O):</strong> Released by bacteria, factories, and fertilizers; damages the ozone layer.</li>
                <li><strong>Chlorofluorocarbons (CFCs):</strong> Human-made fluorinated gases that damage the ozone layer and act as powerful greenhouse insulation.</li>
            </ul>

            <h2>V. The Hiatus (Klimapause)</h2>
            <p>A period (approx. 2000–2011) where global surface warming appeared to slow down temporarily. Proposed explanations include: Reduced solar output, increased volcanic activity, less water vapor in the stratosphere, and natural variations in ocean heat uptake (e.g., La Niña trend).</p>

            <h2>VI. 10 Myths About Climate Change (WWF)</h2>
            <ol>
                <li><strong>Myth: Climate has always changed.</strong> Fact: Current warming is too rapid for natural cycles.</li>
                <li><strong>Myth: Plants need CO2.</strong> Fact: They can only absorb so much, and deforestation reduces global capacity.</li>
                <li><strong>Myth: It’s still cold, so global warming isn't real.</strong> Fact: Warming causes more extreme and severe weather.</li>
                <li><strong>Myth: It’s a future problem.</strong> Fact: Scientists warn we have limited time left to avoid breakdown.</li>
                <li><strong>Myth: Renewable energy is a money-making scheme.</strong> Fact: Solar and wind are now mathematically the cheapest energy sources.</li>
                <li><strong>Myth: Polar bear numbers are increasing.</strong> Fact: Arctic warming makes it harder for them to hunt and breed.</li>
                <li><strong>Myth: Renewables only work when it's not cloudy/windy.</strong> Fact: New storage techniques manage demand.</li>
                <li><strong>Myth: Animals will adapt.</strong> Fact: The speed of change makes adaptation impossible for many.</li>
                <li><strong>Myth: Getting rid of humans can fix this.</strong> Fact: Systems for 100% renewables already exist; we need political action.</li>
                <li><strong>Myth: China is the only one responsible.</strong> Fact: China is a massive global investor in renewables; it's a shared global responsibility.</li>
            </ol>
        `,
        glossary: [
            { term: "Climate Change", def: "A persistent variation in climate state parameters over decades or longer." },
            { term: "Greenhouse Effect", def: "Natural planetary warming caused by atmospheric gases trapping solar heat." },
            { term: "Orbital Eccentricity", def: "The cyclical shifting of Earth's orbit from circular to elliptical shape (100,000-year cycle)." },
            { term: "Axial Inclination", def: "The angle variation of Earth's tilt between 22.1° and 24.5° affecting seasons." },
            { term: "Axial Precession", def: "The structural rotational wobble of Earth's axis on a 26,000-year cycle." },
            { term: "Apsidal Precession", def: "Irregular wobble of Earth's entire orbital ellipse due to Jupiter and Saturn." },
            { term: "Maunder Minimum", def: "Period of minimal sunspot activity (1645–1715) tracking with the Little Ice Age." },
            { term: "Klimapause", def: "The global warming slowdown period observed between the years 2000 and 2011." }
        ],
        flashcards: [
            { front: "What is the minimum timeline constraint for Climate Change?", back: "It must persist for decades or longer." },
            { front: "How long is the cyclical timeline of Orbital Eccentricity?", back: "100,000 years." },
            { front: "What does Axial Inclination (Tilt) modify?", back: "Seasonal intensity (Less tilt = warmer winters/cooler summers)." },
            { front: "What planets cause Earth's Apsidal Precession?", back: "Jupiter and Saturn." },
            { front: "What is the duration of the standard Sunspot Cycle?", back: "11 years." },
            { front: "What is the discrepancy between calculated and observed Earth temperatures?", back: "Calculated is 255 K (-18°C) while observed is 288 K (+15°C); resolved by the Greenhouse Effect." },
            { front: "Which greenhouse gas drives the absolute largest share of insulation?", back: "Water Vapor (66–85%)." },
            { front: "What temporary flatline warming anomaly occurred between 2000 and 2011?", back: "The Klimapause or 'The Hiatus'." },
            { front: "Who first mathematically connected carbon dioxide spikes with atmospheric warming trends back in 1896?", back: "Svante Arrhenius (implied in background history context)." }
        ],
        quiz: [
            { question: "Which Milankovitch cycle tracks the transformation of Earth's orbit from circular to elliptical over 100,000 years?", options: { a: "Axial Inclination", b: "Orbital Eccentricity", c: "Axial Precession", d: "Apsidal Precession" }, answer: "b" },
            { question: "What is the cycle duration for Earth's Axial Inclination (Tilt) transformations?", options: { a: "26,000 years", b: "41,000 years", c: "100,000 years", d: "11,000 years" }, answer: "c" },
            { question: "Which cycle tracks the 'wobble' of Earth's rotational axis over a 26,000-year timeline?", options: { a: "Orbital Eccentricity", b: "Axial Precession", c: "Apsidal Precession", d: "Sunspot Cycle" }, answer: "b" },
            { question: "What irregular wobble occurs due to Earth's gravitational interactions with Jupiter and Saturn?", options: { a: "Axial Precession", b: "Orbital Eccentricity", c: "Apsidal Precession", d: "Maunder Minimum" }, answer: "c" },
            { question: "The Maunder Minimum (1645–1715) was characterized by minimal sunspot counts matching which era?", options: { a: "The Klimapause", b: "The Agricultural Revolution", c: "The Little Ice Age", d: "Modern Warming" }, answer: "c" },
            { question: "What is the calculated emission temperature of Earth as a blackbody without its atmospheric layer?", options: { a: "288 K", b: "255 K", c: "273 K", d: "300 K" }, answer: "b" },
            { question: "What is the observed global mean surface temperature of our planet?", options: { a: "-18°C (255 K)", b: "~+15°C (288 K)", c: "0°C (273 K)", d: "+33°C (306 K)" }, answer: "b" },
            { question: "What percentage of the natural greenhouse effect is driven by Water Vapor?", options: { a: "10–20%", b: "40–50%", c: "66–85%", d: "90–95%" }, answer: "c" },
            { question: "Which greenhouse gas is the primary contributor to human-caused global warming via fossil fuels?", options: { a: "Methane", b: "Carbon Dioxide", c: "Nitrous Oxide", d: "Chlorofluorocarbons" }, answer: "b" },
            { question: "Which greenhouse gas is released significantly via wetlands, rice farming, and cattle production?", options: { a: "Ozone", b: "Nitrous Oxide", c: "Methane", d: "Water Vapor" }, answer: "c" },
            { question: "Which gas acts as a shield in the upper atmosphere but turns into an aggressive GHG at ground level?", options: { a: "CFCs", b: "Nitrous Oxide", c: "Ozone", d: "Carbon Dioxide" }, answer: "c" },
            { question: "Agricultural fertilizers and specialized factories release which ozone-damaging greenhouse gas?", options: { a: "Methane", b: "Nitrous Oxide", c: "Chlorofluorocarbons", d: "Water Vapor" }, answer: "b" },
            { question: "What human-made fluorinated gases act as highly potent greenhouse gases while destroying ozone fields?", options: { a: "Ozone", b: "Methane", c: "Chlorofluorocarbons (CFCs)", d: "Nitrous Oxide" }, answer: "c" },
            { question: "The Klimapause/Hiatus warming deceleration trend took place during which years?", options: { a: "1980–1990", b: "1995–2005", c: "2000–2011", d: "2012–2022" }, answer: "c" },
            { question: "Which of the following is NOT an explanation for the 2000–2011 Klimapause slowdown?", options: { a: "Reduced solar output", b: "Increased volcanic activity", c: "La Niña ocean trends", d: "Rapid polar bear population booms" }, answer: "d" },
            { question: "According to the WWF debunking rules, what is the core reality behind the myth that plants need CO2?", options: { a: "Plants completely stop absorbing CO2 at night", b: "They have finite absorption limits, and deforestation harms capacity", c: "Plants convert CO2 directly into methane", d: "CO2 kills all plant structures instantly" }, answer: "b" },
            { question: "What is the factual response to the myth that cold weather events disprove global warming?", options: { a: "Warming causes more extreme, unpredictable, and severe weather", b: "The ice caps are expanding", c: "Cold weather has been entirely eliminated", d: "Fossil fuels cool the lower atmosphere" }, answer: "a" },
            { question: "What is the state of clean wind and solar infrastructures compared to other grid utilities?", options: { a: "They are currently the most expensive", b: "They are mathematically the cheapest energy sources", c: "They only operate during peak summers", d: "They do not function on a commercial scale" }, answer: "b" },
            { question: "Why is adaptation to modern climate change impossible for many animal species?", options: { a: "They lack migration maps", b: "The unprecedented speed of change outpaces biological adaptation timelines", c: "Invasive species prevent mutation", d: "Renewable energy structures disrupt paths" }, answer: "b" },
            { question: "What is required to resolve the climate breakdown crisis according to the WWF?", options: { a: "Misanthropic actions", b: "Structural political action utilizing existing renewable systems", c: "Waiting for future technologies", d: "Relying strictly on China" }, answer: "b" },
            { question: "What specific parameter identifies climate change occurrences according to official definitions?", options: { a: "Hourly shifting barometric keys", b: "Changes in the mean and/or variability of its properties", c: "Strictly ocean temperature drops", d: "Volcanic dust thickness metrics" }, answer: "b" },
            { question: "A structural change in the shape of Earth's orbit from circular to elliptical is named:", options: { a: "Precession", b: "Inclination", c: "Eccentricity", d: "Apsidal warp" }, answer: "c" },
            { question: "When Earth's axial inclination tilt minimizes down to 22.1°, what is the visual seasonal impact?", options: { a: "Warmer summers and colder winters", b: "Warmer winters and cooler summers", c: "Complete elimination of spring models", d: "Constant global freezing states" }, answer: "b" },
            { question: "What is the numerical value assigned to Earth's current baseline axial inclination tilt?", options: { a: "21.5°", b: "23.5°", c: "24.5°", d: "22.1°" }, answer: "b" },
            { question: "Axial Precession changes which metric over its 26,000-year cyclical duration?", options: { a: "The exact distance to the Sun", b: "The timing of seasons and target North stars", c: "The exact chemical ratio of water vapor", d: "The speed of ocean heat storage updates" }, answer: "b" },
            { question: "The waxing and waning phases of solar sunspots run on a cycle length of:", options: { a: "5 years", b: "11 years", c: "26 years", d: "100 years" }, answer: "b" },
            { question: "What mathematical tool models planetary blackbody temperature required to achieve energy balance?", options: { a: "The Spencer-Humboldt index", b: "The Emission Temperature formula", c: "The Latitudinal gradient log scale", d: "The Z-value linear scale" }, answer: "b" },
            { question: "What is the absolute numerical gap between Earth's calculated emission temperature and its observed surface temperature?", options: { a: "10°C", b: "33°C", c: "15°C", d: "50°C" }, answer: "b" },
            { question: "Water vapor traps heat escaping from Earth, forcing more evaporation. This cyclical dynamic is a:", options: { a: "Negative feedback loop", b: "Positive feedback loop", c: "Classful system constraint", d: "Denormalized data loop" }, answer: "b" },
            { question: "Ground-level Ozone (O3) as a toxic greenhouse insulation hazard is primarily formed by:", options: { a: "Agricultural fertilizers", b: "Burning gas", c: "Wetland bacteria fermentation", d: "Deforestation loops" }, answer: "b" },
            { question: "Which greenhouse gas is primarily targeted as an artifact generated by chemical factories and fertilizers?", options: { a: "Methane", b: "Nitrous Oxide", c: "Chlorofluorocarbons", d: "Carbon Dioxide" }, answer: "b" },
            { question: "What ocean temperature variation trend was linked with explaining the 2000–2011 Klimapause hiatus?", options: { a: "El Niño warming surges", b: "La Niña cooling trends", c: "Apsidal current blocks", d: "Stratospheric evaporation drops" }, answer: "b" },
            { question: "The myth that plant life can absorb endless volumes of human-caused CO2 is debunked by pointing out:", options: { a: "Deforestation continually reduces global absorption capacity", b: "Plants release methane when processing CO2", c: "Fossil fuels poison plant roots immediately", d: "CO2 blocks solar radiation from reaching leaves" }, answer: "a" },
            { question: "What structural fact refutes the myth that cold winters mean global warming is a hoax?", options: { a: "The calculated blackbody temperature is dropping", b: "Atmospheric warming triggers more extreme and severe weather disruptions", c: "The Maunder Minimum has restarted", d: "Renewable storage grids cool the air layers" }, answer: "b" },
            { question: "What factual data breaks the myth that clean energy installations damage corporate economies?", options: { a: "They require massive human labor pools", b: "Wind and solar are now mathematically the cheapest energy sources", c: "They depend heavily on state constraints", d: "They prevent update anomalies in industry grids" }, answer: "b" },
            { question: "What is the primary factor limiting polar bear survival parameters in warming Arctic zones?", options: { a: "Excessive industrial factory noise", b: "Loss of sea ice boundaries, making it harder to hunt and breed", c: "Invasive alien species competition", d: "Acute patent validation delays" }, answer: "b" },
            { question: "Utility-scale storage networks help completely resolve which clean energy myth?", options: { a: "Renewables are a money-making scheme", b: "Renewables only work when it is not cloudy or windy", c: "Animals will adapt naturally", d: "China runs the entire system alone" }, answer: "b" },
            { question: "What is the core flaw behind the misanthropic claim that eliminating humans is the only climate fix?", options: { a: "Human biology acts as a carbon sync", b: "Systems for 100% renewables already exist; we need political action", c: "Deforestation stops if populations scale up", d: "Sunspot cycles normalize without human presence" }, answer: "b" },
            { question: "Why is managing emissions structured as a global responsibility rather than just China's fault?", options: { a: "China refuses to build solar fields", b: "Emissions follow a global latitudinal gradient flow", c: "China is a massive investor in renewables; all nations contribute to emissions", d: "The calculation of T_earth runs independent of China" }, answer: "c" },
            { question: "The state of planetary insulation where solar radiation becomes trapped inside atmospheric boundaries is the:", options: { a: "Milankovitch curve", b: "Greenhouse Effect", c: "Klimapause slowdown", d: "Apsidal precession track" }, answer: "b" },
            { question: "Earth's orbit stretches from nearly circular to slightly elliptical. This shape is:", options: { a: "Wobble", b: "Tilt", c: "Eccentricity", d: "Precession" }, answer: "c" },
            { question: "What element represents the denominator constant symbol (sigma) in the planetary temperature calculation formula?", options: { a: "Solar radiation constant", b: "Stefan-Boltzmann blackbody constant", c: "Planetary albedo rating", d: "Eccentricity deviation index" }, answer: "b" },
            { question: "What is the primary operational source responsible for emitting Chlorofluorocarbons (CFCs)?", options: { a: "Cattle farming fermentation", b: "Human-made industrial synthetic processing", c: "Wetland bacterial decomposition", d: "Fossil fuel engine combustion" }, answer: "b" },
            { question: "A persistent climate shift parameter must stay active for what minimum duration framework?", options: { a: "A few weeks", b: "One standard sunspot phase", c: "Decades or longer", d: "Exactly 11 years" }, answer: "c" },
            { question: "The term 'Klimapause' is utilized by scientific bodies to reference what specific era?", options: { a: "The Little Ice Age milestone", b: "The 2000–2011 surface warming hiatus", c: "The Maunder Minimum solar block", d: "The modern renewable transition milestone" }, answer: "b" },
            { question: "Planetary albedo (alpha_p) represents which parameter in the planetary climate math equation?", options: { a: "Atmospheric insulation ratio", b: "Planetary reflectivity index", c: "Solar constant output", d: "Blackbody tracking variance" }, answer: "b" },
            { question: "Which greenhouse gas handles the largest baseline percentage range of insulation traps?", options: { a: "Carbon Dioxide", b: "Methane", c: "Water Vapor", d: "Nitrous Oxide" }, answer: "c" },
            { question: "Deforestation reduces the global planetary capacity to safely handle which specific element?", options: { a: "Nitrous Oxide fertilizers", b: "Carbon Dioxide absorption", c: "Methane wetland expansion", d: "Stratospheric water vapor blocks" }, answer: "b" },
            { question: "Axial Precession transformations run through their full lifecycle over how many years?", options: { a: "11,000", b: "26,000", c: "41,000", d: "100,000" }, answer: "b" },
            { question: "What historical solar inactivity cycle corresponds directly with the climate phenomenon called the 'Little Ice Age'?", options: { a: "The Klimapause", b: "The Maunder Minimum", c: "High Eccentricity phase", d: "The Anthropogenic maximum" }, answer: "b" }
        ]
    },
    {
        id: "mod5",
        title: "S&T & Nation Building",
        proper: `
            <h2>I. Historical Background in the Philippines</h2>
            <ul>
                <li><strong>Pre-Spanish Era:</strong> S&T was embedded deeply in the baseline way of life, traditional agriculture, and survival configurations.</li>
                <li><strong>Spanish Era:</strong> Introduced structured formal educational institutions, establishing institutional science.</li>
                <li><strong>American Invasion:</strong> Held a far more transformative influence than Spain, rapidly "Americanizing" the system, public health, and engineering tracks.</li>
                <li><strong>Japanese Occupation:</strong> Brought severe infrastructure destruction; hard times rebuilding after the war.</li>
                <li><strong>Liberation & the New Republic:</strong> Focus aligned toward utilizing state resources for structured S&T development.</li>
            </ul>

            <h2>II. Government Policies and S&T Clusters</h2>
            <p>The <strong>National Research Council of the Philippines (NRCP)</strong> clustered policy initiatives into four disciplines to build competitiveness:</p>
            <ol>
                <li>Social Sciences, Humanities, Education, International Policies, and Governance.</li>
                <li>Physics, Engineering, Industrial Research, Earth/Space Sciences, and Mathematics.</li>
                <li>Medical, Chemical, and Pharmaceutical Sciences.</li>
                <li>Biological Sciences, Agriculture, and Forestry.</li>
            </ol>

            <h2>III. DOST Programs for National S&T Capability</h2>
            <ul>
                <li><strong>Scholarships:</strong> For undergraduate and graduate S&T studies.</li>
                <li><strong>Philippine Science High School (PSHS):</strong> Secondary subsystem specialized in training young Filipinos.</li>
                <li><strong>National Complexes:</strong> National Science and Engineering Complexes built at UP Diliman.</li>
                <li><strong>Balik Scientist Program:</strong> Encouraging expert Filipino scientists abroad to return.</li>
                <li><strong>S4CP (Science for Change Program):</strong> Created to accelerate STI (Science, Technology, and Innovation) outputs.</li>
                <li><strong>NICER Program:</strong> Targets capacitating regional Higher Education Institutions (HEIs) for R&D.</li>
                <li><strong>CRADLE:</strong> Facilitates innovation transfer from academe directly to industrial sectors.</li>
            </ul>

            <h2>IV. Famous Filipino Scientists and Major Contributions</h2>
            <table>
                <tr><th>Scientist</th><th>Major State Contribution</th></tr>
                <tr><td>Ramon Cabanos Barba</td><td>Outstanding research on tissue culture in Philippine mangoes.</td></tr>
                <tr><td>Josefino Casas Comiso</td><td>Observing Antarctica using satellite imagery datasets.</td></tr>
                <tr><td>Jose Bejar Cruz Jr.</td><td>Internationally recognized pioneer in electrical engineering tracks.</td></tr>
                <tr><td>Lourdes Jansuy Cruz</td><td>Advanced biochemistry research regarding sea snail venom profiles.</td></tr>
                <tr><td>Fabian Millar Dayrit</td><td>Scientific research validations on herbal medicines.</td></tr>
                <tr><td>Enrique Mapua Ostrea Jr.</td><td>Inventing the specialized meconium drug testing protocols.</td></tr>
                <tr><td>Rafael Dineros Guerrero III</td><td>Pioneering research validation regarding tilapia culture.</td></tr>
                <tr><td>Lilian Formalejo Patena</td><td>Research outputs in national plant biotechnology tracks.</td></tr>
                <tr><td>Mari-Jo Panganiban Ruiz</td><td>Outstanding mathematics educator and advanced graph theorist.</td></tr>
                <tr><td>Gregory Ligot Tangonan</td><td>Applied research engineering in modern communications technology.</td></tr>
            </table>

            <h2>V. Innovation Indicators and Performance Rankings (2021)</h2>
            <p><strong>Modernization:</strong> The single greatest visual indicator of successful state S&T implementation.</p>
            <p><strong>Prominent Innovations:</strong> The SALt lamp (Aisa Mijeno), Diwata 1 (microsatellite), Salamander amphibious trike, and the Hybrid Electric Train.</p>
            <ul>
                <li><strong>IMD World Competitiveness index:</strong> Philippines ranked 52nd out of 64 countries.</li>
                <li><strong>Global Innovation Index (GII):</strong> Philippines secured the 51st position globally.</li>
                <li><strong>Digital Competitiveness Index:</strong> Philippines tracked at the 58th rank.</li>
            </ul>
        `,
        glossary: [
            { term: "NRCP", def: "National Research Council of the Philippines; structures state policies into four core disciplines." },
            { term: "Balik Scientist", def: "State initiative incentivizing expert overseas Filipino scientists to return home." },
            { term: "S4CP", def: "Science for Change Program; state structural framework designed to accelerate STI outputs." },
            { term: "NICER", def: "Program aiming to capacitate regional HEIs for targeted local research and development." },
            { term: "CRADLE", def: "Synergy program bridging knowledge transfer from academic institutions directly to industry." },
            { term: "Modernization", def: "The absolute primary public indicator of successful S&T implementation." }
        ],
        flashcards: [
            { front: "Which historical power had the largest modernizing influence on Philippine S&T education?", back: "The United States ('Americanized' the educational and public health systems)." },
            { front: "How many policy tracking clusters does the NRCP implement?", back: "Four functional clustered areas." },
            { front: "What is the primary function of the CRADLE program?", back: "To facilitate knowledge and technology transfer from the academe to industrial sectors." },
            { front: "Who invented the meconium drug testing protocol?", back: "Enrique Mapua Ostrea Jr." },
            { front: "What local innovation did Aisa Mijeno introduce?", back: "The SALt lamp." },
            { front: "What was the Philippines' global rank in the 2021 Global Innovation Index (GII)?", back: "51st place." }
        ],
        quiz: [
            { question: "Which colonial era introduced the first structured formal education system to institutionalize science in the Philippines?", options: { a: "Pre-Spanish Era", b: "Spanish Era", c: "American Invasion", d: "Japanese Occupation" }, answer: "b" },
            { question: "Which invading power had the most profound, lasting structural influence on 'Americanizing' Philippine S&T fields?", options: { a: "Spanish", b: "Japanese", c: "American", d: "British" }, answer: "c" },
            { question: "How many disciplinary policy clusters were established by the National Research Council of the Philippines (NRCP)?", options: { a: "Two", b: "Three", c: "Four", d: "Five" }, answer: "c" },
            { question: "Which DOST program focuses specifically on inviting Filipino scientists working abroad to return and share expertise?", options: { a: "NICER Program", b: "CRADLE initiative", c: "Balik Scientist Program", d: "S4CP framework" }, answer: "c" },
            { question: "What does the abbreviation S4CP stand for under the DOST development framework?", options: { a: "Systems for Climate Protection", b: "Science for Change Program", c: "State Scientists Scholarship Plan", d: "Socio-Cultural Policy Cluster" }, answer: "b" },
            { question: "Which program targets capacitating regional Higher Education Institutions (HEIs) for localized R&D tracks?", options: { a: "CRADLE", b: "NICER", c: "Balik Scientist", d: "PSHS" }, answer: "b" },
            { question: "Which initiative facilitates direct research and innovation knowledge transfer from the academe to corporate industries?", options: { a: "NICER", b: "S4CP", c: "CRADLE", d: "UP Diliman Complexes" }, answer: "c" },
            { question: "Ramon Cabanos Barba is globally acclaimed for his outstanding research output involving:", options: { a: "Antarctic satellite mapping", b: "Sea snail venom isolation", c: "Tissue culture induction in Philippine mangoes", d: "Graph theory applications" }, answer: "c" },
            { question: "Which scientist pioneered the observation of Antarctica utilizing advanced satellite imagery datasets?", options: { a: "Jose Bejar Cruz Jr.", b: "Josefino Casas Comiso", c: "Gregory Ligot Tangonan", d: "Fabian Millar Dayrit" }, answer: "b" },
            { question: "Who is the internationally recognized pioneer in electrical engineering tracks listed in the module?", options: { a: "Jose Bejar Cruz Jr.", b: "Lourdes Jansuy Cruz", c: "Gregory Ligot Tangonan", d: "Ramon Cabanos Barba" }, answer: "a" },
            { question: "Lourdes Jansuy Cruz achieved notable scientific distinction for her research into:", options: { a: "Tilapia culture mechanics", b: "Meconium testing validation", c: "Sea snail venom profiles", d: "Herbal medicine isolation" }, answer: "c" },
            { question: "Who invented the meconium drug testing protocols to evaluate newborn drug exposures?", options: { a: "Enrique Mapua Ostrea Jr.", b: "Rafael Dineros Guerrero III", c: "Lilian Formalejo Patena", d: "Jose Bejar Cruz Jr." }, answer: "a" },
            { question: "Rafael Dineros Guerrero III is famous for his applied research outputs regarding:", options: { a: "Mango tissue cultivation", b: "Tilapia culture systems", c: "Graph theory instructions", d: "Communications engineering" }, answer: "b" },
            { question: "What mathematical discipline and specialization is associated with educator Mari-Jo Panganiban Ruiz?", options: { a: "Calculus", b: "Biotechnology math", c: "Graph theory", d: "Satellite data analysis" }, answer: "c" },
            { question: "What is considered the single greatest indicator of successful Science and Technology implementation in nation-building?", options: { a: "Patent application delays", b: "Modernization", c: "Low state spending", d: "Isolationist policies" }, answer: "b" },
            { question: "Who developed the environmentally sustainable SALt lamp innovation?", options: { a: "Mari-Jo Panganiban Ruiz", b: "Aisa Mijeno", c: "Lilian Formalejo Patena", d: "Gregory Ligot Tangonan" }, answer: "b" },
            { question: "What was the name of the first microsatellite engineered to represent the Philippines?", options: { a: "Salamander 1", b: "Diwata 1", c: "Agila 2", d: "DOST-Sat" }, answer: "b" },
            { question: "Where did the Philippines rank out of 64 countries in the 2021 IMD World Competitiveness index?", options: { a: "51st", b: "52nd", c: "58th", d: "64th" }, answer: "c" },
            { question: "What position did the Philippines secure in the 2021 Global Innovation Index (GII)?", options: { a: "51st", b: "52nd", c: "58th", d: "60th" }, answer: "a" },
            { question: "Which factor is identified as a baseline bottleneck stalling local scientific and innovation growth?", options: { a: "High public awareness", b: "Excessive corporate budgets", c: "Low government spending in STI", d: "An overabundance of patents" }, answer: "c" },
            { question: "During the pre-Spanish era, Science and Technology in the Philippines was directly:", options: { a: "Regulated by central state testing boards", b: "Embedded in the way of life and survival configurations", c: "Imported via industrial factory shipping lines", d: "Restricted to elite mathematics academies" }, answer: "b" },
            { question: "Which regime caused complete structural wreckage to infrastructure, hindering research cycles?", options: { a: "Spanish colonization", b: "American invasion", c: "Japanese Occupation", d: "The New Republic mandate" }, answer: "c" },
            { question: "NRCP Policy Cluster 1 addresses which specific structural focus areas?", options: { a: "Physics, Engineering, and Mathematics", b: "Social Sciences, Humanities, Education, Governance", c: "Medical and Pharmaceutical Sciences", d: "Agriculture and Forestry development" }, answer: "b" },
            { question: "NRCP Policy Cluster 2 encompasses which scientific disciplines?", options: { a: "Humanities and international policies", b: "Physics, Engineering, Industrial Research, Earth/Space, Math", c: "Chemical and Pharmaceutical validations", d: "Biological and forestry resource tracking" }, answer: "b" },
            { question: "What is the primary operational mission definition of the DOST NICER program?", options: { a: "To invite overseas scientists back to local complexes", b: "To capacitate regional Higher Education Institutions for R&D", c: "To build amphibious vehicles for public transport", d: "To manage student undergraduate scholarship portfolios" }, answer: "b" },
            { question: "Gregory Ligot Tangonan is highly celebrated for his advanced research work in which track?", options: { a: "Antarctic satellite mapping", b: "Mango tissue culture", c: "Modern communications technology", d: "Herbal medicine isolation" }, answer: "c" },
            { question: "Fabian Millar Dayrit achieved notable distinction for his research validation regarding:", options: { a: "Meconium drug testing protocols", b: "Herbal medicines", c: "Tilapia culture structures", d: "Graph theory instructions" }, answer: "b" },
            { question: "Lilian Formalejo Patena is celebrated for her specific scientific research contributions within:", options: { a: "Electrical engineering design", b: "Plant biotechnology tracks", c: "Sea snail venom mapping", d: "Satellite imagery archives" }, answer: "b" },
            { question: "What state ranking parameter did the Philippines capture on the 2021 Digital Competitiveness Index?", options: { a: "51st", b: "52nd", c: "58th", d: "64th" }, answer: "c" },
            { question: "The lack of public awareness and literacy regarding scientific breakthroughs creates a:", options: { a: "Highly dynamic innovation ecosystem", b: "Bottleneck hindering national science and innovation growth", c: "Rapid acceleration of patent application approvals", d: "Balanced framework for resource deployment" }, answer: "b" },
            { question: "What unique vehicle concept represents a local innovation for amphibious travel?", options: { a: "The Hybrid Electric Train", b: "The Salamander amphibious trike", c: "Diwata 1 microsatellite", d: "The PSHS carrier shuttle" }, answer: "b" },
            { question: "Which state program accelerates Science, Technology, and Innovation outputs via structured state spending?", options: { a: "NICER", b: "S4CP", c: "CRADLE", d: "Balik Scientist" }, answer: "b" },
            { question: "The specialized meconium testing procedure developed by Enrique Mapua Ostrea Jr. is built to detect:", options: { a: "Planetary temperature equations errors", b: "Drug exposures inside newborn infants", c: "Venom profiles in marine snail targets", d: "Tissue culture anomalies in mango clones" }, answer: "b" },
            { question: "State scholarship tracking systems under the DOST are designed to fund students in:", options: { a: "Undergraduate and graduate S&T studies", b: "Strictly foreign business management programs", c: "Historical diorama creation tracks", d: "Misanthropic climate philosophy models" }, answer: "a" },
            { question: "What indicator tracks the core implementation success of state science and technology fields?", options: { a: "Patent process stagnation", b: "Modernization", c: "Ecosystem fragmentation", d: "Low state capability spending" }, answer: "b" },
            { question: "The state-engineered Hybrid Electric Train stands as a public indicator of progress in which sector?", options: { a: "Agricultural automation", b: "Transportation and innovation", c: "Ozone layer protection", d: "Marine bio-preservation" }, answer: "b" },
            { question: "Deficiencies in processing what legal asset hinders local Filipino inventors according to growth summaries?", options: { a: "Surrogate keys validation lists", b: "State patent registration", c: "Scholarship allocation frameworks", d: "NRCP cluster assignments" }, answer: "b" },
            { question: "The structural Americanization of public health and engineering systems occurred during which historical layout?", options: { a: "Pre-Spanish trade era", b: "Spanish educational baseline", c: "American Invasion", d: "Japanese reconstruction loop" }, answer: "c" },
            { question: "Which local innovation was explicitly developed by inventor Aisa Mijeno?", options: { a: "The Salamander trike", b: "The SALt lamp", c: "Diwata 1 microsatellite", d: "Hybrid Electric Train" }, answer: "b" },
            { question: "A systemic weakness within social and professional culture tracks directly impacts what metric?", options: { a: "The cycle duration of sunspots", b: "The state innovation growth index", c: "The calculation of blackbody T_earth", d: "The latitudinal gradient parameters" }, answer: "b" },
            { question: "What ranking slot did Singapore capture in the 2021 WCY report, highlighting a drop of four spots?", options: { a: "1st", b: "2nd", c: "5th", d: "11th" }, answer: "c" },
            { question: "Which country ranked first overall in the 2021 GII report evaluation?", options: { a: "Sweden", b: "United States", c: "Switzerland", d: "Singapore" }, answer: "c" },
            { question: "What index maps innovation outputs divided cleanly by input sub-indices?", options: { a: "Digital concentrator score", b: "Innovation Efficiency Ratio", c: "Business agility matrix", d: "Basic infrastructure parameter" }, answer: "b" },
            { question: "The Oslo Manual formulation strictly targets defining which milestone term?", options: { a: "Modernization", b: "Innovation", c: "Patent classification", d: "Ecosystem setup" }, answer: "b" },
            { question: "What was the specific sum of money funneled via state Grants-In-Aid for research since 2015?", options: { a: "Php 1.4 Trillion", b: "Php 8.5 Billion", c: "Php 20 Billion", d: "Php 500 Million" }, answer: "b" },
            { question: "The NSEC and NEC installations are built within which structural campus boundary?", options: { a: "Bicol University", b: "UP Diliman", c: "Palawan Master Grounds", d: "Mt. Makiling Complex" }, answer: "b" },
            { question: "The acronym WCY stands for which annual benchmark compilation?", options: { a: "World Conservation Yearly", b: "World Competitiveness Yearbook", c: "WCMC Climate Yield", d: "Western Colonization Years" }, answer: "b" },
            { question: "Which factor ranked as the absolute lowest element/weakness in the WCY opinion survey for the PH?", options: { a: "Skilled workforce", b: "Competitive tax regime", c: "Open and positive attitudes", d: "Cost competitiveness" }, answer: "b" },
            { question: "Which factor tracked as the absolute highest criteria strength (87.5%) in the WCY survey for the PH?", options: { a: "Policy stability", b: "Reliable infrastructure", c: "Skilled workforce", d: "Strong R&D culture" }, answer: "c" },
            { question: "Which contemporary challenge highlights national health infrastructural goals for economic recovery?", options: { a: "Controlling sunspot irradiation spikes", b: "Implementing full vaccine rollout and controlling epidemics", c: "Expanding the meconium testing metrics", d: "Stalling the regional HEIs funding lines" }, answer: "b" }
        ]
    }
];
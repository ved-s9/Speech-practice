import type { Topic, TopicCategory } from '../types'

export const topics: Topic[] = [
  // General Science (12)
  { id: 'gs-01', category: 'general_science', difficulty: 'easy', prompt: "Explain Newton's three laws of motion with everyday examples." },
  { id: 'gs-02', category: 'general_science', difficulty: 'medium', prompt: 'Speak on the law of conservation of energy and its applications.' },
  { id: 'gs-03', category: 'general_science', difficulty: 'easy', prompt: 'Explain how photosynthesis works and why it is vital for life on Earth.' },
  { id: 'gs-04', category: 'general_science', difficulty: 'medium', prompt: 'Describe the structure and function of the human heart and circulatory system.' },
  { id: 'gs-05', category: 'general_science', difficulty: 'medium', prompt: 'Explain the difference between acids, bases, and salts with examples.' },
  { id: 'gs-06', category: 'general_science', difficulty: 'easy', prompt: 'Speak on the water cycle and its importance to agriculture and climate.' },
  { id: 'gs-07', category: 'general_science', difficulty: 'medium', prompt: 'Explain electromagnetic waves and how they are used in communication.' },
  { id: 'gs-08', category: 'general_science', difficulty: 'easy', prompt: 'Describe the states of matter and the processes of evaporation and condensation.' },
  { id: 'gs-09', category: 'general_science', difficulty: 'medium', prompt: 'Explain the greenhouse effect and its role in global warming.' },
  { id: 'gs-10', category: 'general_science', difficulty: 'hard', prompt: 'Speak on nuclear fission and fusion — principles and practical uses.' },
  { id: 'gs-11', category: 'general_science', difficulty: 'easy', prompt: 'Explain how vaccines work to build immunity in the human body.' },
  { id: 'gs-12', category: 'general_science', difficulty: 'medium', prompt: 'Describe the solar system and the relative positions of planets.' },

  // Elementary Mathematics (12)
  { id: 'em-01', category: 'elementary_math', difficulty: 'easy', prompt: 'Explain the Pythagoras theorem and solve a practical height-and-distance problem.' },
  { id: 'em-02', category: 'elementary_math', difficulty: 'medium', prompt: 'Speak on simple and compound interest — formulas and real-life applications.' },
  { id: 'em-03', category: 'elementary_math', difficulty: 'medium', prompt: 'Explain trigonometric ratios and their use in finding heights and distances.' },
  { id: 'em-04', category: 'elementary_math', difficulty: 'easy', prompt: 'Describe mean, median, and mode with an example dataset.' },
  { id: 'em-05', category: 'elementary_math', difficulty: 'medium', prompt: 'Explain ratio, proportion, and variation with defense logistics examples.' },
  { id: 'em-06', category: 'elementary_math', difficulty: 'easy', prompt: 'Speak on time, speed, and distance problems used in navigation.' },
  { id: 'em-07', category: 'elementary_math', difficulty: 'medium', prompt: 'Explain the properties of triangles, circles, and parallelograms.' },
  { id: 'em-08', category: 'elementary_math', difficulty: 'hard', prompt: 'Describe simultaneous linear equations and how to solve them graphically.' },
  { id: 'em-09', category: 'elementary_math', difficulty: 'medium', prompt: 'Explain surface area and volume of cylinders, cones, and spheres.' },
  { id: 'em-10', category: 'elementary_math', difficulty: 'easy', prompt: 'Speak on percentages, profit and loss in supply chain scenarios.' },
  { id: 'em-11', category: 'elementary_math', difficulty: 'medium', prompt: 'Explain prime numbers, HCF, LCM, and the Euclidean algorithm.' },
  { id: 'em-12', category: 'elementary_math', difficulty: 'medium', prompt: 'Describe logarithms — laws of logarithms and their use in calculations.' },

  // Engineering Science (14)
  { id: 'en-01', category: 'engineering', difficulty: 'medium', prompt: "Explain Bernoulli's principle and its role in aircraft lift." },
  { id: 'en-02', category: 'engineering', difficulty: 'medium', prompt: 'Speak on stress, strain, and Young\'s modulus in structural design.' },
  { id: 'en-03', category: 'engineering', difficulty: 'easy', prompt: 'Describe how gear trains and levers provide mechanical advantage.' },
  { id: 'en-04', category: 'engineering', difficulty: 'medium', prompt: 'Explain the working of a four-stroke internal combustion engine.' },
  { id: 'en-05', category: 'engineering', difficulty: 'medium', prompt: 'Speak on semiconductor basics — diodes, transistors, and their applications.' },
  { id: 'en-06', category: 'engineering', difficulty: 'hard', prompt: 'Explain thermodynamic laws and the Carnot cycle in heat engines.' },
  { id: 'en-07', category: 'engineering', difficulty: 'medium', prompt: 'Describe Ohm\'s law, series and parallel circuits in electrical systems.' },
  { id: 'en-08', category: 'engineering', difficulty: 'medium', prompt: 'Explain the principles of fluid pressure and Pascal\'s law with hydraulic examples.' },
  { id: 'en-09', category: 'engineering', difficulty: 'hard', prompt: 'Speak on jet propulsion — how turbojet and turbofan engines work.' },
  { id: 'en-10', category: 'engineering', difficulty: 'medium', prompt: 'Explain corrosion, alloys, and material selection for military equipment.' },
  { id: 'en-11', category: 'engineering', difficulty: 'medium', prompt: 'Describe the working of transformers and AC power distribution.' },
  { id: 'en-12', category: 'engineering', difficulty: 'easy', prompt: 'Explain friction, lubrication, and bearing types in machinery.' },
  { id: 'en-13', category: 'engineering', difficulty: 'hard', prompt: 'Speak on control systems basics — feedback loops and stability.' },
  { id: 'en-14', category: 'engineering', difficulty: 'medium', prompt: 'Explain GPS triangulation and inertial navigation principles.' },

  // Defense GK (12)
  { id: 'dg-01', category: 'defense_gk', difficulty: 'medium', prompt: 'Explain the role of DRDO in India\'s defense research and development.' },
  { id: 'dg-02', category: 'defense_gk', difficulty: 'easy', prompt: 'Speak on the structure and commands of the Indian Army.' },
  { id: 'dg-03', category: 'defense_gk', difficulty: 'medium', prompt: 'Describe how radar systems detect and track aircraft and missiles.' },
  { id: 'dg-04', category: 'defense_gk', difficulty: 'medium', prompt: 'Explain the Indian Navy\'s fleet composition and strategic role.' },
  { id: 'dg-05', category: 'defense_gk', difficulty: 'easy', prompt: 'Speak on the Indian Air Force — its commands and key aircraft types.' },
  { id: 'dg-06', category: 'defense_gk', difficulty: 'hard', prompt: 'Describe ballistic vs cruise missiles and India\'s missile development programs.' },
  { id: 'dg-07', category: 'defense_gk', difficulty: 'medium', prompt: 'Explain the concept of nuclear deterrence and India\'s no-first-use policy.' },
  { id: 'dg-08', category: 'defense_gk', difficulty: 'medium', prompt: 'Speak on cyber warfare threats and measures to secure military networks.' },
  { id: 'dg-09', category: 'defense_gk', difficulty: 'easy', prompt: 'Describe the SSB interview process and what officers look for in candidates.' },
  { id: 'dg-10', category: 'defense_gk', difficulty: 'medium', prompt: 'Explain the Line of Control, LOC violations, and border management challenges.' },
  { id: 'dg-11', category: 'defense_gk', difficulty: 'medium', prompt: 'Speak on UN peacekeeping missions and India\'s contributions.' },
  { id: 'dg-12', category: 'defense_gk', difficulty: 'hard', prompt: 'Describe electronic warfare — jamming, spoofing, and countermeasures.' },

  // History & Geography (12)
  { id: 'hg-01', category: 'history_geography', difficulty: 'medium', prompt: 'Explain the causes and consequences of the Battle of Plassey (1757).' },
  { id: 'hg-02', category: 'history_geography', difficulty: 'medium', prompt: 'Speak on the Indian freedom struggle — key movements from 1857 to 1947.' },
  { id: 'hg-03', category: 'history_geography', difficulty: 'easy', prompt: 'Describe the Himalayan river systems and their importance to India.' },
  { id: 'hg-04', category: 'history_geography', difficulty: 'medium', prompt: 'Explain the mechanism of the Indian monsoon and its impact on agriculture.' },
  { id: 'hg-05', category: 'history_geography', difficulty: 'medium', prompt: 'Speak on the Indo-Pak wars of 1965, 1971, and 1999 — causes and outcomes.' },
  { id: 'hg-06', category: 'history_geography', difficulty: 'easy', prompt: 'Describe India\'s major physiographic divisions and their characteristics.' },
  { id: 'hg-07', category: 'history_geography', difficulty: 'medium', prompt: 'Explain the Revolt of 1857 — causes, leaders, and significance.' },
  { id: 'hg-08', category: 'history_geography', difficulty: 'medium', prompt: 'Speak on the strategic importance of the Indian Ocean Region.' },
  { id: 'hg-09', category: 'history_geography', difficulty: 'easy', prompt: 'Describe the climate zones of India and factors influencing them.' },
  { id: 'hg-10', category: 'history_geography', difficulty: 'hard', prompt: 'Explain the partition of India in 1947 and its long-term consequences.' },
  { id: 'hg-11', category: 'history_geography', difficulty: 'medium', prompt: 'Speak on major dams, rivers, and water disputes in India.' },
  { id: 'hg-12', category: 'history_geography', difficulty: 'medium', prompt: 'Describe the Mauryan and Gupta empires and their contributions to India.' },

  // Current Affairs (12)
  { id: 'ca-01', category: 'current_affairs', difficulty: 'medium', prompt: 'Speak on India\'s recent space missions and ISRO\'s strategic goals.' },
  { id: 'ca-02', category: 'current_affairs', difficulty: 'medium', prompt: 'Explain recent developments in India\'s defense budget and modernization plans.' },
  { id: 'ca-03', category: 'current_affairs', difficulty: 'easy', prompt: 'Discuss the impact of climate change on national security and disaster response.' },
  { id: 'ca-04', category: 'current_affairs', difficulty: 'medium', prompt: 'Speak on Atmanirbhar Bharat in defense manufacturing.' },
  { id: 'ca-05', category: 'current_affairs', difficulty: 'medium', prompt: 'Explain India\'s relations with neighboring countries and border diplomacy.' },
  { id: 'ca-06', category: 'current_affairs', difficulty: 'easy', prompt: 'Discuss the role of artificial intelligence in modern warfare.' },
  { id: 'ca-07', category: 'current_affairs', difficulty: 'medium', prompt: 'Speak on renewable energy adoption and India\'s net-zero commitments.' },
  { id: 'ca-08', category: 'current_affairs', difficulty: 'hard', prompt: 'Explain the Quad alliance and its significance for Indo-Pacific security.' },
  { id: 'ca-09', category: 'current_affairs', difficulty: 'medium', prompt: 'Discuss drone technology in surveillance and combat operations.' },
  { id: 'ca-10', category: 'current_affairs', difficulty: 'easy', prompt: 'Speak on women\'s increasing role in the Indian armed forces.' },
  { id: 'ca-11', category: 'current_affairs', difficulty: 'medium', prompt: 'Explain India\'s semiconductor mission and strategic technology self-reliance.' },
  { id: 'ca-12', category: 'current_affairs', difficulty: 'medium', prompt: 'Discuss humanitarian assistance and disaster relief (HADR) operations by Indian forces.' },
]

export function getRandomTopic(
  categories: TopicCategory[],
  excludeIds: string[] = [],
): Topic {
  const pool = topics.filter(
    (topic) => categories.includes(topic.category) && !excludeIds.includes(topic.id),
  )

  if (pool.length === 0) {
    const fallback = topics.filter((topic) => categories.includes(topic.category))
    if (fallback.length === 0) {
      return topics[Math.floor(Math.random() * topics.length)]
    }
    return fallback[Math.floor(Math.random() * fallback.length)]
  }

  return pool[Math.floor(Math.random() * pool.length)]
}

export interface TopicPractice {
  topic: string;
  category: "Core Mastery" | "Active Practice" | "Continued Practice";
  focus: string;
}

export const CODING_CONFIG = {
  sectionTitle: "Building Strong Algorithmic Foundations",
  primaryLanguage: "Java",
  focusArea: "Data Structures and Algorithms",
  challengeName: "150 Days of Coding",
  platform: "LeetCode",
  focusLevel: "Intermediate-level problem solving and revision",
  /**
   * Replace with your actual LeetCode profile URL when ready.
   */
  leetcodeProfileUrl: "https://leetcode.com/u/YOUR_LEETCODE_USERNAME/",
  isLeetCodePlaceholder: true,
  /**
   * Manually configurable progress values.
   * Update these numbers directly in src/data/coding.ts as you progress.
   * Visitors can also preview adjustments locally via the interactive config drawer.
   */
  trackerDefaults: {
    targetDays: 150,
    completedDays: 0,
    problemsSolved: 0,
    currentStreak: 0,
    isConfigured: false,
  },
  topics: [
    {
      topic: "Arrays & Strings",
      category: "Core Mastery",
      focus: "Two-pointer, sliding window, prefix sums & in-place transforms",
    },
    {
      topic: "Linked Lists, Stacks & Queues",
      category: "Core Mastery",
      focus: "Fast/slow pointers, monotonic stacks & deque patterns",
    },
    {
      topic: "HashMap & HashSet",
      category: "Core Mastery",
      focus: "O(1) lookups, frequency maps & subarray invariants",
    },
    {
      topic: "Recursion & Backtracking",
      category: "Active Practice",
      focus: "State-space trees, pruning & combinatorial search",
    },
    {
      topic: "Trees & Binary Search Trees",
      category: "Active Practice",
      focus: "DFS/BFS traversals, LCA & balanced BST properties",
    },
    {
      topic: "Searching & Sorting",
      category: "Core Mastery",
      focus: "Binary search on answer, merge/quick sort & custom comparators",
    },
    {
      topic: "Graph Algorithms",
      category: "Continued Practice",
      focus: "BFS/DFS, topological sort & shortest paths",
    },
    {
      topic: "Greedy & Dynamic Programming",
      category: "Continued Practice",
      focus: "Optimal substructure, memoization & state transitions",
    },
  ] satisfies TopicPractice[],
  complexityNotes: [
    "Asymptotic Time & Space Complexity Analysis (Big-O)",
    "Java Collections Framework internals & memory trade-offs",
    "Iterative vs. recursive stack overhead evaluation",
  ],
} as const;

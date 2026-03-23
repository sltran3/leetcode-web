import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';

// ============================================================
// SECTION: DATA & CONSTANTS
// ============================================================

const PROBLEM_CATEGORIES = [
  {
    name: "Arrays & Two Pointers",
    problems: [
      { id: "two-sum", name: "Two Sum", difficulty: "Easy", frequency: 86, pattern: "Hash Map", lc: "https://leetcode.com/problems/two-sum/", nc: "https://neetcode.io/problems/two-integer-sum" },
      { id: "trapping-rain-water", name: "Trapping Rain Water", difficulty: "Hard", frequency: 74, pattern: "Two Pointers", lc: "https://leetcode.com/problems/trapping-rain-water/", nc: "https://neetcode.io/problems/trapping-rain-water" },
      { id: "minimum-array-sum", name: "Minimum Array Sum", difficulty: "Medium", frequency: 74, pattern: "Dynamic Programming", lc: "https://leetcode.com/problems/minimum-array-sum/", nc: "https://neetcode.io/problems/minimum-array-sum" },
      { id: "merge-intervals", name: "Merge Intervals", difficulty: "Medium", frequency: 64, pattern: "Sorting", lc: "https://leetcode.com/problems/merge-intervals/", nc: "https://neetcode.io/problems/merge-intervals" },
      { id: "merge-sorted-array", name: "Merge Sorted Array", difficulty: "Easy", frequency: 64, pattern: "Two Pointers", lc: "https://leetcode.com/problems/merge-sorted-array/", nc: "https://neetcode.io/problems/merge-sorted-array" },
      { id: "kth-largest-element-in-an-array", name: "Kth Largest Element in an Array", difficulty: "Medium", frequency: 64, pattern: "Heap / Priority Queue", lc: "https://leetcode.com/problems/kth-largest-element-in-an-array/", nc: "https://neetcode.io/problems/kth-largest-integer-in-a-stream" },
      { id: "3sum", name: "3Sum", difficulty: "Medium", frequency: 60, pattern: "Two Pointers", lc: "https://leetcode.com/problems/3sum/", nc: "https://neetcode.io/problems/three-integer-sum" },
      { id: "maximum-subarray", name: "Maximum Subarray", difficulty: "Medium", frequency: 45, pattern: "Kadane's Algorithm", lc: "https://leetcode.com/problems/maximum-subarray/", nc: "https://neetcode.io/problems/maximum-subarray" },
      { id: "sliding-window-maximum", name: "Sliding Window Maximum", difficulty: "Hard", frequency: 45, pattern: "Monotonic Deque", lc: "https://leetcode.com/problems/sliding-window-maximum/", nc: "https://neetcode.io/problems/sliding-window-maximum" },
      { id: "product-of-array-except-self", name: "Product of Array Except Self", difficulty: "Medium", frequency: 45, pattern: "Prefix Sum", lc: "https://leetcode.com/problems/product-of-array-except-self/", nc: "https://neetcode.io/problems/products-of-array-discluding-self" },
      { id: "spiral-matrix", name: "Spiral Matrix", difficulty: "Medium", frequency: 51, pattern: "Matrix Traversal", lc: "https://leetcode.com/problems/spiral-matrix/", nc: "https://neetcode.io/problems/spiral-matrix" },
      { id: "k-closest-points-to-origin", name: "K Closest Points to Origin", difficulty: "Medium", frequency: 51, pattern: "Heap / Priority Queue", lc: "https://leetcode.com/problems/k-closest-points-to-origin/", nc: "https://neetcode.io/problems/k-closest-points-to-origin" },
    ],
  },
  {
    name: "Hash Tables & Strings",
    problems: [
      { id: "group-anagrams", name: "Group Anagrams", difficulty: "Medium", frequency: 72, pattern: "Hash Map", lc: "https://leetcode.com/problems/group-anagrams/", nc: "https://neetcode.io/problems/anagram-groups" },
      { id: "reorganize-string", name: "Reorganize String", difficulty: "Medium", frequency: 72, pattern: "Greedy + Heap", lc: "https://leetcode.com/problems/reorganize-string/", nc: "https://neetcode.io/problems/reorganize-string" },
      { id: "top-k-frequent-elements", name: "Top K Frequent Elements", difficulty: "Medium", frequency: 67, pattern: "Bucket Sort / Heap", lc: "https://leetcode.com/problems/top-k-frequent-elements/", nc: "https://neetcode.io/problems/top-k-elements-in-list" },
      { id: "valid-parentheses", name: "Valid Parentheses", difficulty: "Easy", frequency: 64, pattern: "Stack", lc: "https://leetcode.com/problems/valid-parentheses/", nc: "https://neetcode.io/problems/validate-parentheses" },
      { id: "subarray-sum-equals-k", name: "Subarray Sum Equals K", difficulty: "Medium", frequency: 60, pattern: "Prefix Sum + Hash Map", lc: "https://leetcode.com/problems/subarray-sum-equals-k/", nc: "https://neetcode.io/problems/subarray-sum-equals-k" },
      { id: "longest-substring-without-repeating-characters", name: "Longest Substring Without Repeating Characters", difficulty: "Medium", frequency: 45, pattern: "Sliding Window", lc: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", nc: "https://neetcode.io/problems/longest-substring-without-duplicates" },
      { id: "minimum-window-substring", name: "Minimum Window Substring", difficulty: "Hard", frequency: 56, pattern: "Sliding Window", lc: "https://leetcode.com/problems/minimum-window-substring/", nc: "https://neetcode.io/problems/minimum-window-with-characters" },
      { id: "longest-common-prefix", name: "Longest Common Prefix", difficulty: "Easy", frequency: 51, pattern: "String Traversal", lc: "https://leetcode.com/problems/longest-common-prefix/", nc: "https://neetcode.io/problems/longest-common-prefix" },
      { id: "insert-delete-getrandom-o1", name: "Insert Delete GetRandom O(1)", difficulty: "Medium", frequency: 51, pattern: "Hash Map + Array", lc: "https://leetcode.com/problems/insert-delete-getrandom-o1/", nc: "https://neetcode.io/problems/insert-delete-getrandom-o1" },
      { id: "first-unique-character-in-a-string", name: "First Unique Character in a String", difficulty: "Easy", frequency: 51, pattern: "Hash Map", lc: "https://leetcode.com/problems/first-unique-character-in-a-string/", nc: "https://neetcode.io/problems/first-unique-character-in-a-string" },
      { id: "generate-parentheses", name: "Generate Parentheses", difficulty: "Medium", frequency: 45, pattern: "Backtracking", lc: "https://leetcode.com/problems/generate-parentheses/", nc: "https://neetcode.io/problems/generate-parentheses" },
      { id: "longest-palindromic-substring", name: "Longest Palindromic Substring", difficulty: "Medium", frequency: 51, pattern: "Expand Around Center", lc: "https://leetcode.com/problems/longest-palindromic-substring/", nc: "https://neetcode.io/problems/longest-palindromic-substring" },
      { id: "zigzag-conversion", name: "Zigzag Conversion", difficulty: "Medium", frequency: 56, pattern: "String Simulation", lc: "https://leetcode.com/problems/zigzag-conversion/", nc: "https://neetcode.io/problems/zigzag-conversion" },
      { id: "letter-combinations-of-a-phone-number", name: "Letter Combinations of a Phone Number", difficulty: "Medium", frequency: 56, pattern: "Backtracking", lc: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", nc: "https://neetcode.io/problems/letter-combinations-of-a-phone-number" },
    ],
  },
  {
    name: "Dynamic Programming",
    problems: [
      { id: "best-time-to-buy-and-sell-stock", name: "Best Time to Buy and Sell Stock", difficulty: "Easy", frequency: 69, pattern: "Greedy / DP", lc: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", nc: "https://neetcode.io/problems/buy-and-sell-crypto" },
      { id: "jump-game", name: "Jump Game", difficulty: "Medium", frequency: 60, pattern: "Greedy", lc: "https://leetcode.com/problems/jump-game/", nc: "https://neetcode.io/problems/jump-game" },
      { id: "coin-change", name: "Coin Change", difficulty: "Medium", frequency: 56, pattern: "Bottom-Up DP", lc: "https://leetcode.com/problems/coin-change/", nc: "https://neetcode.io/problems/coin-change" },
      { id: "house-robber", name: "House Robber", difficulty: "Medium", frequency: 45, pattern: "1D DP", lc: "https://leetcode.com/problems/house-robber/", nc: "https://neetcode.io/problems/house-robber" },
      { id: "word-break", name: "Word Break", difficulty: "Medium", frequency: 36, pattern: "Bottom-Up DP", lc: "https://leetcode.com/problems/word-break/", nc: "https://neetcode.io/problems/word-break" },
      { id: "climbing-stairs", name: "Climbing Stairs", difficulty: "Easy", frequency: 36, pattern: "Fibonacci DP", lc: "https://leetcode.com/problems/climbing-stairs/", nc: "https://neetcode.io/problems/climbing-stairs" },
      { id: "minimum-path-sum", name: "Minimum Path Sum", difficulty: "Medium", frequency: 36, pattern: "2D DP", lc: "https://leetcode.com/problems/minimum-path-sum/", nc: "https://neetcode.io/problems/minimum-path-sum" },
      { id: "best-time-to-buy-and-sell-stock-ii", name: "Best Time to Buy and Sell Stock II", difficulty: "Medium", frequency: 45, pattern: "Greedy", lc: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/", nc: "https://neetcode.io/problems/buy-and-sell-crypto-ii" },
      { id: "maximum-profit-in-job-scheduling", name: "Maximum Profit in Job Scheduling", difficulty: "Hard", frequency: 45, pattern: "DP + Binary Search", lc: "https://leetcode.com/problems/maximum-profit-in-job-scheduling/", nc: "https://neetcode.io/problems/maximum-profit-in-job-scheduling" },
      { id: "pascals-triangle", name: "Pascal's Triangle", difficulty: "Easy", frequency: 36, pattern: "2D DP", lc: "https://leetcode.com/problems/pascals-triangle/", nc: "https://neetcode.io/problems/pascals-triangle" },
      { id: "majority-element", name: "Majority Element", difficulty: "Easy", frequency: 36, pattern: "Boyer-Moore Voting", lc: "https://leetcode.com/problems/majority-element/", nc: "https://neetcode.io/problems/majority-element" },
    ],
  },
  {
    name: "Linked Lists",
    problems: [
      { id: "lru-cache", name: "LRU Cache", difficulty: "Medium", frequency: 81, pattern: "Doubly Linked List + Hash Map", lc: "https://leetcode.com/problems/lru-cache/", nc: "https://neetcode.io/problems/lru-cache" },
      { id: "merge-k-sorted-lists", name: "Merge k Sorted Lists", difficulty: "Hard", frequency: 67, pattern: "Heap / Divide & Conquer", lc: "https://leetcode.com/problems/merge-k-sorted-lists/", nc: "https://neetcode.io/problems/merge-k-sorted-linked-lists" },
      { id: "copy-list-with-random-pointer", name: "Copy List with Random Pointer", difficulty: "Medium", frequency: 67, pattern: "Hash Map", lc: "https://leetcode.com/problems/copy-list-with-random-pointer/", nc: "https://neetcode.io/problems/copy-linked-list-with-random-pointer" },
      { id: "palindrome-linked-list", name: "Palindrome Linked List", difficulty: "Easy", frequency: 45, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/palindrome-linked-list/", nc: "https://neetcode.io/problems/linked-list-cycle-detection" },
      { id: "add-two-numbers", name: "Add Two Numbers", difficulty: "Medium", frequency: 51, pattern: "Linked List Traversal", lc: "https://leetcode.com/problems/add-two-numbers/", nc: "https://neetcode.io/problems/add-two-numbers" },
      { id: "merge-two-sorted-lists", name: "Merge Two Sorted Lists", difficulty: "Easy", frequency: 36, pattern: "Two Pointer Merge", lc: "https://leetcode.com/problems/merge-two-sorted-lists/", nc: "https://neetcode.io/problems/merge-two-sorted-linked-lists" },
      { id: "reverse-nodes-in-k-group", name: "Reverse Nodes in k-Group", difficulty: "Hard", frequency: 36, pattern: "Recursion / Iteration", lc: "https://leetcode.com/problems/reverse-nodes-in-k-group/", nc: "https://neetcode.io/problems/reverse-nodes-in-k-group" },
      { id: "remove-nth-node-from-end-of-list", name: "Remove Nth Node From End of List", difficulty: "Medium", frequency: 36, pattern: "Fast & Slow Pointers", lc: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", nc: "https://neetcode.io/problems/remove-node-from-end-of-linked-list" },
    ],
  },
  {
    name: "Trees & Graphs",
    problems: [
      { id: "number-of-islands", name: "Number of Islands", difficulty: "Medium", frequency: 82, pattern: "DFS / BFS Flood Fill", lc: "https://leetcode.com/problems/number-of-islands/", nc: "https://neetcode.io/problems/count-number-of-islands" },
      { id: "lowest-common-ancestor-of-a-binary-tree", name: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", frequency: 51, pattern: "DFS", lc: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", nc: "https://neetcode.io/problems/lowest-common-ancestor-in-binary-search-tree" },
      { id: "rotting-oranges", name: "Rotting Oranges", difficulty: "Medium", frequency: 51, pattern: "Multi-source BFS", lc: "https://leetcode.com/problems/rotting-oranges/", nc: "https://neetcode.io/problems/rotting-fruit" },
      { id: "find-median-from-data-stream", name: "Find Median from Data Stream", difficulty: "Hard", frequency: 45, pattern: "Two Heaps", lc: "https://leetcode.com/problems/find-median-from-data-stream/", nc: "https://neetcode.io/problems/find-median-in-a-data-stream" },
      { id: "course-schedule", name: "Course Schedule", difficulty: "Medium", frequency: 56, pattern: "Topological Sort", lc: "https://leetcode.com/problems/course-schedule/", nc: "https://neetcode.io/problems/course-schedule" },
      { id: "flood-fill", name: "Flood Fill", difficulty: "Easy", frequency: 51, pattern: "DFS / BFS", lc: "https://leetcode.com/problems/flood-fill/", nc: "https://neetcode.io/problems/flood-fill" },
      { id: "binary-tree-zigzag-level-order-traversal", name: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", frequency: 36, pattern: "BFS Level Order", lc: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/", nc: "https://neetcode.io/problems/binary-tree-level-order-traversal" },
      { id: "maximum-depth-of-binary-tree", name: "Maximum Depth of Binary Tree", difficulty: "Easy", frequency: 36, pattern: "DFS", lc: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", nc: "https://neetcode.io/problems/depth-of-binary-tree" },
      { id: "populating-next-right-pointers-in-each-node", name: "Populating Next Right Pointers in Each Node", difficulty: "Medium", frequency: 36, pattern: "BFS / Level Order", lc: "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/", nc: "https://neetcode.io/problems/populating-next-right-pointers-in-each-node" },
      { id: "longest-consecutive-sequence", name: "Longest Consecutive Sequence", difficulty: "Medium", frequency: 36, pattern: "Hash Set", lc: "https://leetcode.com/problems/longest-consecutive-sequence/", nc: "https://neetcode.io/problems/longest-consecutive-sequence" },
      { id: "binary-tree-right-side-view", name: "Binary Tree Right Side View", difficulty: "Medium", frequency: 36, pattern: "BFS Level Order", lc: "https://leetcode.com/problems/binary-tree-right-side-view/", nc: "https://neetcode.io/problems/binary-tree-right-side-view" },
      { id: "word-ladder", name: "Word Ladder", difficulty: "Hard", frequency: 56, pattern: "BFS Shortest Path", lc: "https://leetcode.com/problems/word-ladder/", nc: "https://neetcode.io/problems/word-ladder" },
      { id: "all-nodes-distance-k-in-binary-tree", name: "All Nodes Distance K in Binary Tree", difficulty: "Medium", frequency: 56, pattern: "DFS + Graph", lc: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/", nc: "https://neetcode.io/problems/all-nodes-distance-k-in-binary-tree" },
    ],
  },
  {
    name: "Binary Search",
    problems: [
      { id: "median-of-two-sorted-arrays", name: "Median of Two Sorted Arrays", difficulty: "Hard", frequency: 56, pattern: "Binary Search on Partition", lc: "https://leetcode.com/problems/median-of-two-sorted-arrays/", nc: "https://neetcode.io/problems/median-of-two-sorted-arrays" },
      { id: "search-in-rotated-sorted-array", name: "Search in Rotated Sorted Array", difficulty: "Medium", frequency: 36, pattern: "Modified Binary Search", lc: "https://leetcode.com/problems/search-in-rotated-sorted-array/", nc: "https://neetcode.io/problems/find-target-in-rotated-sorted-array" },
      { id: "find-peak-element", name: "Find Peak Element", difficulty: "Medium", frequency: 45, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/find-peak-element/", nc: "https://neetcode.io/problems/find-peak-element" },
      { id: "koko-eating-bananas", name: "Koko Eating Bananas", difficulty: "Medium", frequency: 45, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/koko-eating-bananas/", nc: "https://neetcode.io/problems/eating-bananas" },
      { id: "capacity-to-ship-packages-within-d-days", name: "Capacity to Ship Packages Within D Days", difficulty: "Medium", frequency: 51, pattern: "Binary Search on Answer", lc: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/", nc: "https://neetcode.io/problems/capacity-to-ship-packages-within-d-days" },
      { id: "find-first-and-last-position-of-element-in-sorted-array", name: "Find First and Last Position of Element in Sorted Array", difficulty: "Medium", frequency: 45, pattern: "Binary Search Bounds", lc: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/", nc: "https://neetcode.io/problems/find-first-and-last-position-of-element-in-sorted-array" },
    ],
  },
  {
    name: "Stack & Monotonic",
    problems: [
      { id: "basic-calculator-ii", name: "Basic Calculator II", difficulty: "Medium", frequency: 64, pattern: "Stack", lc: "https://leetcode.com/problems/basic-calculator-ii/", nc: "https://neetcode.io/problems/basic-calculator-ii" },
      { id: "basic-calculator", name: "Basic Calculator", difficulty: "Hard", frequency: 56, pattern: "Stack", lc: "https://leetcode.com/problems/basic-calculator/", nc: "https://neetcode.io/problems/basic-calculator" },
      { id: "largest-rectangle-in-histogram", name: "Largest Rectangle in Histogram", difficulty: "Hard", frequency: 45, pattern: "Monotonic Stack", lc: "https://leetcode.com/problems/largest-rectangle-in-histogram/", nc: "https://neetcode.io/problems/largest-rectangle-in-histogram" },
      { id: "implement-queue-using-stacks", name: "Implement Queue using Stacks", difficulty: "Easy", frequency: 51, pattern: "Stack Design", lc: "https://leetcode.com/problems/implement-queue-using-stacks/", nc: "https://neetcode.io/problems/implement-queue-using-stacks" },
    ],
  },
  {
    name: "Math & Simulation",
    problems: [
      { id: "reverse-integer", name: "Reverse Integer", difficulty: "Medium", frequency: 36, pattern: "Math / Overflow", lc: "https://leetcode.com/problems/reverse-integer/", nc: "https://neetcode.io/problems/reverse-integer" },
      { id: "integer-to-roman", name: "Integer to Roman", difficulty: "Medium", frequency: 36, pattern: "Greedy Mapping", lc: "https://leetcode.com/problems/integer-to-roman/", nc: "https://neetcode.io/problems/integer-to-roman" },
      { id: "powx-n", name: "Pow(x, n)", difficulty: "Medium", frequency: 36, pattern: "Fast Exponentiation", lc: "https://leetcode.com/problems/powx-n/", nc: "https://neetcode.io/problems/pow-x-n" },
      { id: "palindrome-number", name: "Palindrome Number", difficulty: "Easy", frequency: 51, pattern: "Math", lc: "https://leetcode.com/problems/palindrome-number/", nc: "https://neetcode.io/problems/is-palindrome" },
      { id: "gas-station", name: "Gas Station", difficulty: "Medium", frequency: 36, pattern: "Greedy", lc: "https://leetcode.com/problems/gas-station/", nc: "https://neetcode.io/problems/gas-station" },
      { id: "valid-sudoku", name: "Valid Sudoku", difficulty: "Medium", frequency: 36, pattern: "Hash Set Validation", lc: "https://leetcode.com/problems/valid-sudoku/", nc: "https://neetcode.io/problems/valid-sudoku" },
      { id: "combination-sum", name: "Combination Sum", difficulty: "Medium", frequency: 36, pattern: "Backtracking", lc: "https://leetcode.com/problems/combination-sum/", nc: "https://neetcode.io/problems/combination-sum" },
      { id: "remove-duplicates-from-sorted-array", name: "Remove Duplicates from Sorted Array", difficulty: "Easy", frequency: 51, pattern: "Two Pointers In-place", lc: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", nc: "https://neetcode.io/problems/remove-duplicates-from-sorted-array" },
      { id: "word-search", name: "Word Search", difficulty: "Medium", frequency: 36, pattern: "Backtracking / DFS", lc: "https://leetcode.com/problems/word-search/", nc: "https://neetcode.io/problems/word-search" },
    ],
  },
  {
    name: "Scheduling & Intervals",
    problems: [
      { id: "task-scheduler", name: "Task Scheduler", difficulty: "Medium", frequency: 85, pattern: "Greedy + Heap", lc: "https://leetcode.com/problems/task-scheduler/", nc: "https://neetcode.io/problems/task-scheduling" },
      { id: "meeting-rooms-ii", name: "Meeting Rooms II", difficulty: "Medium", frequency: 51, pattern: "Heap / Sweep Line", lc: "https://leetcode.com/problems/meeting-rooms-ii/", nc: "https://neetcode.io/problems/meeting-schedule-ii" },
      { id: "two-best-non-overlapping-events", name: "Two Best Non-Overlapping Events", difficulty: "Medium", frequency: 56, pattern: "Binary Search + DP", lc: "https://leetcode.com/problems/two-best-non-overlapping-events/", nc: "https://neetcode.io/problems/two-best-non-overlapping-events" },
      { id: "find-k-pairs-with-smallest-sums", name: "Find K Pairs with Smallest Sums", difficulty: "Medium", frequency: 45, pattern: "Heap", lc: "https://leetcode.com/problems/find-k-pairs-with-smallest-sums/", nc: "https://neetcode.io/problems/k-pairs-with-smallest-sums" },
    ],
  },
];

const SCHEDULE_DAYS = [
  {
    day: 1,
    focus: "Hash Map & Frequency Patterns",
    concept: "The hash map is the single most useful tool in interviews. Every problem here reduces to: store something, look it up in O(1).",
    problems: ["two-sum", "group-anagrams", "top-k-frequent-elements", "subarray-sum-equals-k"],
  },
  {
    day: 2,
    focus: "Sliding Window & Two Pointers",
    concept: "These two patterns together solve nearly every subarray/substring problem. Master the expand-right / shrink-left loop.",
    problems: ["trapping-rain-water", "longest-substring-without-repeating-characters", "minimum-window-substring", "merge-sorted-array"],
  },
  {
    day: 3,
    focus: "Linked Lists & Cache Design",
    concept: "LRU Cache is Amazon's most-asked design problem. Understand why doubly linked list + hash map gives O(1) for everything.",
    problems: ["lru-cache", "merge-k-sorted-lists", "copy-list-with-random-pointer", "add-two-numbers"],
  },
  {
    day: 4,
    focus: "Trees, BFS & Graph Traversal",
    concept: "DFS and BFS are the same skeleton — swap recursion/stack for a queue. Number of Islands is the canonical graph problem.",
    problems: ["number-of-islands", "course-schedule", "rotting-oranges", "word-ladder"],
  },
  {
    day: 5,
    focus: "Dynamic Programming",
    concept: "DP = recursion + memoization. Always start by defining what dp[i] means. The hardest part is the recurrence relation.",
    problems: ["best-time-to-buy-and-sell-stock", "coin-change", "house-robber", "jump-game"],
  },
  {
    day: 6,
    focus: "Binary Search & Heaps",
    concept: "Binary search isn't just for sorted arrays — binary search on the answer space solves many optimization problems.",
    problems: ["task-scheduler", "find-median-from-data-stream", "koko-eating-bananas", "capacity-to-ship-packages-within-d-days"],
  },
  {
    day: 7,
    focus: "Mock Interview Day",
    concept: "Treat this exactly like a real interview. Pick 2 unsolved problems at random, set a 35-minute timer, and narrate using the REACT framework.",
    problems: [],
  },
];

const REACT_FRAMEWORK = [
  { letter: "R", word: "Read", desc: "Restate the problem, clarify constraints and edge cases out loud" },
  { letter: "E", word: "Example", desc: "Walk through 2–3 examples by hand including edge cases" },
  { letter: "A", word: "Approach", desc: "Verbalize brute force then optimize, state time/space complexity before coding" },
  { letter: "C", word: "Code", desc: "Write clean code while narrating; use descriptive variable names" },
  { letter: "T", word: "Test", desc: "Trace examples manually, check empty input / single element / duplicates" },
];

const CARL_FRAMEWORK = [
  { letter: "C", word: "Context", desc: "Set the scene in 1–2 sentences" },
  { letter: "A", word: "Action", desc: 'What YOU specifically did — use "I" not "we", be concrete about decisions' },
  { letter: "R", word: "Result", desc: "Measurable outcome, quantify where possible" },
  { letter: "L", word: "Learnings", desc: "What would you do differently? Growth mindset." },
];

const LEADERSHIP_PRINCIPLES = [
  { name: "Customer Obsession", tip: "Leaders start with the customer and work backwards. Use stories where you identified an unmet customer need, went beyond basic requirements, or prevented customer harm even at personal cost. Show data on customer impact." },
  { name: "Ownership", tip: "Think and act like an owner — don't say 'that's not my job.' Share a story where you took responsibility beyond your role, flagged a problem you didn't cause, or delivered something end-to-end without being told to." },
  { name: "Invent and Simplify", tip: "Describe a time you came up with a simpler solution or built something novel. Emphasize that you looked externally for inspiration and reduced complexity rather than adding layers." },
  { name: "Are Right, A Lot", tip: "Show strong judgment and good instincts. Share a story where you made a difficult call with incomplete data, were proven right, or admitted you were wrong and updated your view quickly based on evidence." },
  { name: "Learn and Be Curious", tip: "Describe self-directed learning — a technology or skill you picked up outside work, a mistake that taught you something lasting, or how you proactively researched a domain before being asked." },
  { name: "Hire and Develop the Best", tip: "Share experiences mentoring, coaching, or raising the bar. Describe how you identified a high-potential teammate, gave hard feedback that helped them grow, or built a stronger team through your influence." },
  { name: "Insist on Highest Standards", tip: "Use a story where you pushed back on a subpar solution, re-did work that didn't meet the bar, or held the line on quality when there was pressure to ship fast. Be specific about what 'high standard' meant in that context." },
  { name: "Think Big", tip: "Share a time you proposed or executed a vision beyond immediate scope — a feature that unlocked a new use case, a system redesign with long-term payoff, or a bold bet you made a case for." },
  { name: "Bias for Action", tip: "Describe a situation where speed mattered and you acted decisively with incomplete information. Show calculated risk-taking and clarify that you can reverse decisions when wrong." },
  { name: "Frugality", tip: "Share a story about doing more with less — building a solution with minimal resources, avoiding unnecessary tooling, or finding cost savings. Emphasize ingenuity over budget." },
  { name: "Earn Trust", tip: "Use an example where you were transparent about a mistake, delivered hard feedback diplomatically, or built credibility with skeptical stakeholders through honest communication." },
  { name: "Dive Deep", tip: "Show that you stay connected to the details. Describe debugging a tricky root-cause, analyzing data to challenge an assumption, or catching an error because you looked at the underlying numbers yourself." },
  { name: "Have Backbone; Disagree and Commit", tip: "Share a time you pushed back on a decision from leadership or peers, explained your reasoning clearly, and either changed the outcome or committed fully once overruled. Disagreement should be respectful and data-driven." },
  { name: "Deliver Results", tip: "Quantify your impact. Share a story where you hit a tough deadline, recovered a project that was off-track, or overcame blockers to ship. Use numbers: reduced latency by X%, delivered Y days ahead of schedule." },
  { name: "Strive to Be Earth's Best Employer", tip: "Discuss how you've created inclusive, safe, or empowering environments — advocating for a teammate, improving team processes, or making sure quieter voices were heard in decisions." },
  { name: "Success and Scale Bring Broad Responsibility", tip: "Describe considering second-order effects of your work — privacy, security, fairness, environmental impact, or community effects. Show awareness that engineering at scale has societal consequences." },
];

const STORAGE_KEY = "amazon_study_data";

// ============================================================
// SECTION: localStorage Utilities
// ============================================================

function buildInitialData(allProblems) {
  const problems = {};
  allProblems.forEach((p) => {
    problems[p.id] = { status: "Not Started", confidence: 0 };
  });
  return { problems, schedule: {} };
}

// Merges existing saved progress with any new problems — never overwrites saved data
function loadFromStorage(allProblems) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialData(allProblems);
    const parsed = JSON.parse(raw);
    const problems = { ...parsed.problems };
    allProblems.forEach((p) => {
      if (!problems[p.id]) problems[p.id] = { status: "Not Started", confidence: 0 };
    });
    return { problems, schedule: parsed.schedule || {} };
  } catch {
    return buildInitialData(allProblems);
  }
}

function saveToStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota exceeded — silently ignore
  }
}

// ============================================================
// SECTION: Shared / Small Components
// ============================================================

function CircularProgress({ progress, size = 120, strokeWidth = 12 }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(Math.max(progress, 0), 1));
  const color = progress > 0.7 ? "#7D1535" : "#D9687A";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F9C9C9" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.8s ease, stroke 0.4s ease" }}
      />
    </svg>
  );
}

function MiniRing({ progress, size = 48 }) {
  const sw = 5;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(Math.max(progress, 0), 1));
  const color = progress > 0.7 ? "#7D1535" : "#D9687A";

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F9C9C9" strokeWidth={sw} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke={color} strokeWidth={sw}
        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
    </svg>
  );
}

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5" role="group" aria-label="Confidence rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star} type="button"
          onClick={() => onChange(star === value ? 0 : star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] rounded"
          aria-label={`${star} star`}
        >
          <svg className="w-4 h-4 transition-colors" fill={star <= (hovered || value) ? "#D9687A" : "#F9C9C9"} viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function DifficultyBadge({ difficulty }) {
  const cls = { Easy: "text-[#7D1535] font-semibold", Medium: "text-[#D9687A] font-semibold", Hard: "bg-[#7D1535] text-[#FAF0EE] px-2 rounded-full" };
  const bg = { Easy: "bg-[#7D1535]/15", Medium: "bg-[#D9687A]/20", Hard: "" };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${bg[difficulty]} ${cls[difficulty]}`}>
      {difficulty}
    </span>
  );
}

function FrequencyBadge({ frequency }) {
  const isHigh = frequency >= 70;
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
      style={isHigh
        ? { color: '#7C1532', backgroundColor: 'rgba(124,21,50,0.12)' }
        : { color: '#D4697B', backgroundColor: 'rgba(212,105,123,0.12)' }
      }
    >
      {frequency}%
    </span>
  );
}

// ============================================================
// SECTION: Problems — ProblemRow
// ============================================================

const STATUS_BORDER = {
  "Not Started": "border-l-[#F9C9C9]",
  "In Progress": "border-l-[#D9687A]",
  Solved: "border-l-[#7D1535]",
};

function ProblemRow({ problem, data, onUpdateStatus, onUpdateConfidence, isHighlighted, showCategoryChip }) {
  const rowRef = useRef(null);
  const status = data?.status ?? "Not Started";
  const confidence = data?.confidence ?? 0;

  useEffect(() => {
    if (isHighlighted && rowRef.current) {
      rowRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [isHighlighted]);

  return (
    <div
      ref={rowRef}
      id={`problem-${problem.id}`}
      className={`flex flex-wrap items-center gap-2 px-3 py-2.5 rounded-lg border border-[#D9687A]/20 border-l-4 bg-[#FAF0EE] transition-all duration-300
        ${STATUS_BORDER[status]}
        ${isHighlighted ? "ring-2 ring-[#D9687A] ring-offset-1 bg-[#F9C9C9]/60" : "hover:bg-[#F9C9C9]/40"}`}
    >
      {/* Name */}
      <span className="flex-1 min-w-0 font-medium text-[#7D1535] text-sm leading-tight">
        {problem.name}
      </span>

      {/* Category chip — only in concept view */}
      {showCategoryChip && problem._category && (
        <span className="hidden sm:inline-flex text-[11px] px-2 py-0.5 rounded-full border border-[#D9687A]/25 text-[#D9687A]/70 font-medium flex-shrink-0">
          {problem._category}
        </span>
      )}

      {/* Difficulty + Frequency */}
      <DifficultyBadge difficulty={problem.difficulty} />
      <FrequencyBadge frequency={problem.frequency} />

      {/* Status */}
      <select
        value={status}
        onChange={(e) => onUpdateStatus(problem.id, e.target.value)}
        className="text-xs border border-[#D9687A]/30 rounded-md px-2 py-1 bg-[#FAF0EE] text-[#7D1535] focus:outline-none focus:ring-2 focus:ring-[#D9687A] cursor-pointer"
        aria-label="Problem status"
      >
        <option>Not Started</option>
        <option>In Progress</option>
        <option>Solved</option>
      </select>

      {/* Confidence stars — only when not "Not Started" */}
      {status !== "Not Started" && (
        <StarRating value={confidence} onChange={(v) => onUpdateConfidence(problem.id, v)} />
      )}

      {/* Links */}
      <div className="flex gap-1.5">
        <a
          href={problem.lc} target="_blank" rel="noopener noreferrer"
          className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          aria-label="Open on LeetCode"
        >LC</a>
        <a
          href={problem.nc} target="_blank" rel="noopener noreferrer"
          className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          aria-label="Open on NeetCode"
        >NC</a>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Problems — CategoryAccordion
// ============================================================

function CategoryAccordion({ category, problemData, onUpdateStatus, onUpdateConfidence, statusFilter, difficultyFilter, highlightedId, showCategoryChip, collapseSignal, expandSignal, sortMode = "concept" }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (collapseSignal > 0) setOpen(false);
  }, [collapseSignal]);

  useEffect(() => {
    if (expandSignal > 0) setOpen(true);
  }, [expandSignal]);

  const filteredProblems = useMemo(() => {
    return category.problems
      .filter((p) => {
        const pData = problemData[p.id] ?? { status: "Not Started" };
        const sMatch = statusFilter === "All" || pData.status === statusFilter;
        const dMatch = difficultyFilter === "All" || p.difficulty === difficultyFilter;
        return sMatch && dMatch;
      })
      .sort((a, b) => {
        if (sortMode === "frequency") return b.frequency - a.frequency;
        // Sort by pattern alpha, then frequency desc within same pattern
        if (!showCategoryChip) {
          if (a.pattern < b.pattern) return -1;
          if (a.pattern > b.pattern) return 1;
        }
        return b.frequency - a.frequency;
      });
  }, [category.problems, problemData, statusFilter, difficultyFilter, showCategoryChip, sortMode]);

  const solved = useMemo(
    () => category.problems.filter((p) => problemData[p.id]?.status === "Solved").length,
    [category.problems, problemData]
  );
  const total = category.problems.length;
  const pct = total > 0 ? solved / total : 0;

  if (filteredProblems.length === 0 && (statusFilter !== "All" || difficultyFilter !== "All")) return null;

  return (
    <div className="mb-4 rounded-xl overflow-hidden border border-[#D9687A]/20 shadow-sm">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[#F9C9C9] hover:bg-[#F9C9C9]/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <span className="font-serif font-bold text-[#7D1535] text-base">{category.name}</span>
          <span className="text-xs text-[#D9687A] font-medium">{solved}/{total} solved</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-20 h-2 bg-[#FAF0EE] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct * 100}%`, backgroundColor: pct > 0.7 ? "#7D1535" : "#D9687A" }}
            />
          </div>
          <svg
            className={`w-4 h-4 text-[#D9687A] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="p-3 space-y-2 bg-[#FAF0EE]">
          {filteredProblems.length > 0 ? (
            filteredProblems.map((p) => (
              <ProblemRow
                key={p.id}
                problem={p}
                data={problemData[p.id]}
                onUpdateStatus={onUpdateStatus}
                onUpdateConfidence={onUpdateConfidence}
                isHighlighted={highlightedId === p.id}
                showCategoryChip={showCategoryChip}
              />
            ))
          ) : (
            <p className="text-center text-sm text-[#D9687A]/60 py-4">No problems match the current filters.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
// SECTION: Problems — FrequencyListView
// ============================================================

const FREQ_SHORT_CAT = {
  "Arrays & Two Pointers": "Arrays",
  "Hash Tables & Strings": "Strings",
  "Dynamic Programming": "DP",
  "Linked Lists": "Linked Lists",
  "Trees & Graphs": "Graphs",
  "Binary Search": "Bin. Search",
  "Stack & Monotonic": "Stack",
  "Math & Simulation": "Math",
  "Scheduling & Intervals": "Intervals",
};
const DIFF_ORDER = { Hard: 0, Medium: 1, Easy: 2 };

function FrequencyListView({ studyData, onNavigate }) {
  const sortedProblems = useMemo(() => {
    const enriched = [];
    PROBLEM_CATEGORIES.forEach((cat) => {
      cat.problems.forEach((p) => enriched.push({ ...p, _category: cat.name }));
    });
    return enriched.sort((a, b) => {
      if (b.frequency !== a.frequency) return b.frequency - a.frequency;
      return (DIFF_ORDER[a.difficulty] ?? 2) - (DIFF_ORDER[b.difficulty] ?? 2);
    });
  }, []);

  return (
    <div>
      {/* Legend */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <span
          className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full"
          style={{ color: '#7C1532', backgroundColor: 'rgba(124,21,50,0.12)' }}
        >
          <span className="w-2 h-2 rounded-full inline-block bg-[#7C1532]" />
          70%+ &nbsp;High Priority
        </span>
        <span
          className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full"
          style={{ color: '#D4697B', backgroundColor: 'rgba(212,105,123,0.12)' }}
        >
          <span className="w-2 h-2 rounded-full inline-block bg-[#D4697B]" />
          45–69% &nbsp;Medium Priority
        </span>
      </div>

      {/* List */}
      <div style={{ borderTop: '0.5px solid rgba(212,105,123,0.2)' }}>
        {sortedProblems.map((p, i) => {
          const data = studyData.problems[p.id] ?? { status: 'Not Started', confidence: 0 };
          const status = data.status;
          const isHigh = p.frequency >= 70;
          const isSolved = status === 'Solved';
          const isEven = i % 2 === 0;
          const rowBgClass = isSolved
            ? 'bg-[rgba(124,21,50,0.06)]'
            : isEven
            ? 'bg-[rgba(249,196,196,0.15)]'
            : '';
          const statusDotColor = status === 'Solved' ? '#7C1532' : status === 'In Progress' ? '#D4697B' : '#D9C4C4';

          return (
            <div
              key={p.id}
              className={`flex items-center gap-2 flex-wrap transition-colors hover:bg-[rgba(212,105,123,0.08)] ${rowBgClass}`}
              style={{ padding: '10px 14px', borderBottom: '0.5px solid rgba(212,105,123,0.2)' }}
            >
              {/* Rank */}
              <span className="flex-shrink-0 font-medium" style={{ minWidth: 32, fontSize: 12, color: 'rgba(212,105,123,0.6)' }}>
                #{i + 1}
              </span>

              {/* Freq bar */}
              <div className="flex-shrink-0 rounded overflow-hidden" style={{ width: 80, height: 4, backgroundColor: '#F9C4C4' }}>
                <div style={{ width: `${p.frequency}%`, height: '100%', backgroundColor: isHigh ? '#7C1532' : '#D4697B' }} />
              </div>

              {/* Freq % */}
              <span className="flex-shrink-0 font-medium" style={{ minWidth: 36, fontSize: 13, color: '#7C1532' }}>
                {p.frequency}%
              </span>

              {/* Problem name */}
              <button
                type="button"
                onClick={() => onNavigate(p.id)}
                className="flex-1 min-w-[120px] text-left font-medium text-[#7D1535] text-sm hover:underline focus:outline-none focus-visible:underline"
              >
                {p.name}
              </button>

              {/* Difficulty badge */}
              <DifficultyBadge difficulty={p.difficulty} />

              {/* Category chip */}
              <span
                className="flex-shrink-0 hidden sm:inline-block"
                style={{ backgroundColor: '#FAF6F2', color: '#D4697B', border: '0.5px solid #D4697B', borderRadius: 12, fontSize: 11, padding: '2px 8px' }}
              >
                {FREQ_SHORT_CAT[p._category] ?? p._category}
              </span>

              {/* Pattern chip */}
              <span
                className="flex-shrink-0 hidden md:inline-block"
                style={{ backgroundColor: 'rgba(124,21,50,0.08)', color: '#7C1532', border: '0.5px solid rgba(124,21,50,0.2)', borderRadius: 12, fontSize: 11, padding: '2px 8px' }}
              >
                {p.pattern}
              </span>

              {/* Status dot */}
              <span
                className="flex-shrink-0 inline-block rounded-full"
                style={{ width: 8, height: 8, backgroundColor: statusDotColor }}
              />

              {/* LC / NC */}
              <div className="flex gap-1.5 flex-shrink-0">
                <a href={p.lc} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium">LC</a>
                <a href={p.nc} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-2 py-1 bg-[#D9687A] text-[#FAF0EE] rounded hover:bg-[#7D1535] transition-colors font-medium">NC</a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Problems — StatsBar + FilterBar + ProblemsSection
// ============================================================

function StatsBar({ stats, showingCount }) {
  const chips = [
    { label: "Total", value: stats.total },
    { label: "Solved", value: stats.solved },
    { label: "In Progress", value: stats.inProgress },
    { label: "Avg Confidence", value: stats.avgConfidence > 0 ? `${stats.avgConfidence.toFixed(1)}★` : "—" },
  ];
  if (showingCount !== undefined) chips.push({ label: "Showing", value: showingCount });
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {chips.map((c) => (
        <div key={c.label} className="flex flex-col items-center px-4 py-2.5 bg-[#FAF0EE] border border-[#D9687A] rounded-xl min-w-[72px]">
          <span className="text-xl font-bold text-[#7D1535] leading-tight">{c.value}</span>
          <span className="text-xs text-[#D9687A]/80 mt-0.5">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

function FilterBar({ statusFilter, setStatusFilter, difficultyFilter, setDifficultyFilter }) {
  const statuses = ["All", "Not Started", "In Progress", "Solved"];
  const diffs = ["All", "Easy", "Medium", "Hard"];
  const btn = (active) =>
    `px-2.5 py-1 rounded-full text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
      active ? "bg-[#D9687A] text-[#FAF0EE]" : "bg-[#F9C9C9] text-[#7D1535] hover:bg-[#D9687A]/20"
    }`;
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Status</span>
        {statuses.map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)} className={btn(statusFilter === s)}>{s}</button>
        ))}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Difficulty</span>
        {diffs.map((d) => (
          <button key={d} onClick={() => setDifficultyFilter(d)} className={btn(difficultyFilter === d)}>{d}</button>
        ))}
      </div>
    </div>
  );
}

function ProblemsSection({ studyData, stats, onUpdateStatus, onUpdateConfidence, highlightedProblem }) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [viewMode, setViewMode] = useState("category"); // "category" | "concept"
  const [collapseSignal, setCollapseSignal] = useState(0);
  const [expandSignal, setExpandSignal] = useState(0);
  const [allCollapsed, setAllCollapsed] = useState(false);
  const [sortMode, setSortMode] = useState("concept"); // "concept" | "frequency"
  const [freqNavHighlight, setFreqNavHighlight] = useState(null);

  // Derive concept groups dynamically from pattern field
  const conceptGroups = useMemo(() => {
    const groupMap = {};
    PROBLEM_CATEGORIES.forEach((cat) => {
      cat.problems.forEach((p) => {
        if (!groupMap[p.pattern]) groupMap[p.pattern] = [];
        groupMap[p.pattern].push({ ...p, _category: cat.name });
      });
    });
    // Sort each group's problems by frequency desc
    Object.values(groupMap).forEach((probs) => probs.sort((a, b) => b.frequency - a.frequency));
    // Sort groups by the highest-frequency problem in each group (most interview-relevant first)
    return Object.entries(groupMap)
      .map(([pattern, problems]) => ({ name: pattern, problems }))
      .sort((a, b) => b.problems[0].frequency - a.problems[0].frequency);
  }, []);

  const handleFreqNav = useCallback((id) => {
    setViewMode("category");
    setFreqNavHighlight(id);
    setTimeout(() => setFreqNavHighlight(null), 1500);
  }, []);

  const viewBtn = (mode, label) => (
    <button
      onClick={() => setViewMode(mode)}
      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
        viewMode === mode
          ? "bg-[#D9687A] text-[#FAF0EE] border-[#D9687A]"
          : "bg-transparent text-[#D9687A] border-[#D9687A] hover:bg-[#F9C9C9]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">Practice Problems</h1>
      <p className="text-sm text-[#D9687A]/70 mb-5">Track your progress across all algorithm categories.</p>

      {/* View mode toggle + collapse all */}
      <div className="flex items-center justify-between gap-2 mb-6 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          {viewBtn("category", "By Category")}
          {viewBtn("concept", "By Concept")}
          {viewBtn("frequency", "By Frequency")}
        </div>
        {viewMode !== "frequency" && (
          <button
            onClick={() => {
              if (allCollapsed) {
                setExpandSignal((s) => s + 1);
                setAllCollapsed(false);
              } else {
                setCollapseSignal((s) => s + 1);
                setAllCollapsed(true);
              }
            }}
            className="px-4 py-1.5 rounded-full text-xs font-semibold border border-[#D9687A]/40 text-[#D9687A]/70 hover:bg-[#F9C9C9] hover:text-[#7D1535] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
          >
            {allCollapsed ? "Expand All" : "Collapse All"}
          </button>
        )}
      </div>

      <StatsBar stats={stats} showingCount={viewMode === "frequency" ? stats.total : undefined} />

      {viewMode !== "frequency" && (
        <>
          <FilterBar
            statusFilter={statusFilter} setStatusFilter={setStatusFilter}
            difficultyFilter={difficultyFilter} setDifficultyFilter={setDifficultyFilter}
          />
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <span className="text-xs font-semibold text-[#D9687A]/70 uppercase tracking-wider">Order within groups</span>
            {[["concept", "By Concept"], ["frequency", "By Frequency ↓"]].map(([mode, label]) => (
              <button
                key={mode}
                onClick={() => setSortMode(mode)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
                  sortMode === mode
                    ? "bg-[#D9687A] text-[#FAF0EE] border-[#D9687A]"
                    : "bg-transparent text-[#D9687A] border-[#D9687A] hover:bg-[#F9C9C9]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </>
      )}

      {viewMode === "frequency" ? (
        <FrequencyListView studyData={studyData} onNavigate={handleFreqNav} />
      ) : viewMode === "category"
        ? PROBLEM_CATEGORIES.map((cat) => (
            <CategoryAccordion
              key={cat.name}
              category={cat}
              problemData={studyData.problems}
              onUpdateStatus={onUpdateStatus}
              onUpdateConfidence={onUpdateConfidence}
              statusFilter={statusFilter}
              difficultyFilter={difficultyFilter}
              highlightedId={highlightedProblem || freqNavHighlight}
              collapseSignal={collapseSignal}
              expandSignal={expandSignal}
              sortMode={sortMode}
            />
          ))
        : conceptGroups.map((group) => (
            <CategoryAccordion
              key={group.name}
              category={group}
              problemData={studyData.problems}
              onUpdateStatus={onUpdateStatus}
              onUpdateConfidence={onUpdateConfidence}
              statusFilter={statusFilter}
              difficultyFilter={difficultyFilter}
              highlightedId={highlightedProblem || freqNavHighlight}
              showCategoryChip
              collapseSignal={collapseSignal}
              expandSignal={expandSignal}
              sortMode={sortMode}
            />
          ))
      }
    </div>
  );
}

// ============================================================
// SECTION: Schedule — DayCard + ScheduleSection
// ============================================================

function DayCard({ dayInfo, allProblems, problemData, scheduleData, onProblemClick, onToggleComplete, day7Ids }) {
  const isDay7 = dayInfo.day === 7;
  const ids = isDay7 ? day7Ids : dayInfo.problems;
  const solved = ids.filter((id) => problemData[id]?.status === "Solved").length;
  const progress = ids.length > 0 ? solved / ids.length : 0;
  const isComplete = scheduleData[`day${dayInfo.day}`]?.complete ?? false;

  const getName = (id) => allProblems.find((p) => p.id === id)?.name ?? id;

  const statusDot = (id) => {
    const s = problemData[id]?.status ?? "Not Started";
    if (s === "Solved") return "bg-[#7D1535]";
    if (s === "In Progress") return "bg-[#D9687A]";
    return "bg-[#F9C9C9] border border-[#D9687A]/40";
  };

  return (
    <div
      className={`rounded-xl border bg-[#F9C9C9] border-[#D9687A]/20 p-5 flex flex-col gap-4 transition-all duration-300 ${
        isComplete ? "border-[#7D1535]/30 opacity-90" : ""
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${
                isComplete ? "bg-[#7D1535] text-[#FAF0EE]" : "bg-[#D9687A]/20 text-[#D9687A]"
              }`}
            >
              Day {dayInfo.day}
            </span>
            {isComplete && <span className="text-xs text-[#7D1535] font-medium">Complete</span>}
          </div>
          <h3 className="font-serif font-bold text-[#7D1535] text-base leading-snug">{dayInfo.focus}</h3>
          {dayInfo.concept && (
            <p className="text-[13px] italic leading-snug" style={{ color: 'rgba(212, 105, 123, 0.8)' }}>
              {dayInfo.concept}
            </p>
          )}
          <p className="text-xs text-[#D9687A]/70 mt-0.5">{solved}/{ids.length} solved</p>
        </div>
        <div className="relative flex-shrink-0 flex items-center justify-center w-12 h-12">
          <MiniRing progress={progress} size={48} />
          <span className="absolute text-[10px] font-bold text-[#7D1535] pointer-events-none">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Problem list */}
      <div className="space-y-1">
        {isDay7 && ids.length === 0 ? (
          <p className="text-xs text-[#D9687A]/60 italic px-2">All problems solved — amazing work!</p>
        ) : (
          ids.map((id) => (
            <button
              key={id} type="button"
              onClick={() => onProblemClick(id)}
              className="flex items-center gap-2 w-full text-left px-2 py-1 rounded-md hover:bg-[#D9687A]/10 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
            >
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDot(id)}`} />
              <span
                className={`text-xs transition-colors group-hover:text-[#D9687A] ${
                  problemData[id]?.status === "Solved" ? "line-through text-[#7D1535]/60" : "text-[#7D1535]"
                }`}
              >
                {getName(id)}
              </span>
            </button>
          ))
        )}
      </div>

      {/* Day 7 behavioral reminder */}
      {isDay7 && (
        <div className="bg-[#FAF0EE] rounded-lg p-3 border border-[#D9687A]/20 text-left">
          <p className="text-xs font-bold text-[#7D1535] mb-1">Behavioral Prep Reminder</p>
          <p className="text-xs text-[#7D1535]/70 leading-relaxed">
            Review your CARL stories for each Amazon Leadership Principle. Practice 2–3 responses
            out loud. Time yourself — aim for 90–120 seconds per answer.
          </p>
        </div>
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={() => onToggleComplete(dayInfo.day)}
        className={`w-full py-2 px-4 rounded-lg text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535] ${
          isComplete
            ? "bg-[#7D1535]/10 text-[#7D1535] hover:bg-[#7D1535]/20"
            : "bg-[#D9687A] text-[#FAF0EE] hover:bg-[#7D1535]"
        }`}
      >
        {isComplete ? "↩ Mark Incomplete" : "✓ Mark Day Complete"}
      </button>
    </div>
  );
}

function ScheduleSection({ studyData, allProblems, onToggleComplete, onProblemClick }) {
  // Deterministic: first 2 unsolved problems sorted by id
  const day7Ids = useMemo(() => {
    return allProblems
      .filter((p) => studyData.problems[p.id]?.status !== "Solved")
      .map((p) => p.id)
      .sort()
      .slice(0, 2);
  }, [allProblems, studyData.problems]);

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">7-Day Study Schedule</h1>
      <p className="text-sm text-[#D9687A]/70 mb-6">A structured plan to cover every major topic before your interview.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SCHEDULE_DAYS.map((day) => (
          <DayCard
            key={day.day}
            dayInfo={day}
            allProblems={allProblems}
            problemData={studyData.problems}
            scheduleData={studyData.schedule}
            onProblemClick={onProblemClick}
            onToggleComplete={onToggleComplete}
            day7Ids={day.day === 7 ? day7Ids : []}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Frameworks — REACT, CARL, Leadership Principles
// ============================================================

function FrameworkCard({ title, subtitle, items }) {
  return (
    <div className="bg-[#F9C9C9] rounded-xl border border-[#D9687A]/20 p-6 flex flex-col gap-4">
      <div>
        <h3 className="font-serif font-bold text-[#7D1535] text-xl">{title}</h3>
        <p className="text-xs text-[#D9687A]/70 mt-1">{subtitle}</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.letter} className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#D9687A] text-[#FAF0EE] flex items-center justify-center text-sm font-bold">
              {item.letter}
            </span>
            <div>
              <p className="font-semibold text-[#7D1535] text-sm">{item.word}</p>
              <p className="text-xs text-[#7D1535]/70 mt-0.5 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LPBadge({ lp }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
          expanded
            ? "bg-[#D9687A] text-[#FAF0EE]"
            : "bg-[#FAF0EE] border border-[#D9687A] text-[#7D1535] hover:bg-[#F9C9C9]"
        }`}
        aria-expanded={expanded}
      >
        {lp.name}
      </button>
      {expanded && (
        <div className="mt-1.5 px-3 py-2.5 bg-[#F9C9C9] rounded-lg border border-[#D9687A]/20 text-xs text-[#7D1535]/80 leading-relaxed">
          {lp.tip}
        </div>
      )}
    </div>
  );
}

function FrameworksSection() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-[#7D1535] mb-1">Interview Frameworks</h1>
      <p className="text-sm text-[#D9687A]/70 mb-6">Structured approaches for both coding and behavioral questions.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <FrameworkCard title="REACT Framework" subtitle="For technical / coding problems" items={REACT_FRAMEWORK} />
        <FrameworkCard title="CARL Framework" subtitle="For behavioral questions" items={CARL_FRAMEWORK} />
      </div>

      <div>
        <h2 className="font-serif font-bold text-[#7D1535] text-xl mb-1">Amazon Leadership Principles</h2>
        <p className="text-xs text-[#D9687A]/70 mb-5">Click any principle to reveal interview prep tips.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {LEADERSHIP_PRINCIPLES.map((lp) => (
            <LPBadge key={lp.name} lp={lp} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Reset Confirmation Modal
// ============================================================

function ResetModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="reset-title">
      <div className="bg-[#FAF0EE] rounded-2xl shadow-2xl p-6 max-w-sm w-full border border-[#F9C9C9]">
        <h2 id="reset-title" className="font-serif font-bold text-[#7D1535] text-xl mb-2">Reset All Progress?</h2>
        <p className="text-sm text-[#7D1535]/70 leading-relaxed mb-6">
          This will clear all problem statuses, confidence ratings, and schedule completions. This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-end">
          <button
            type="button" onClick={onCancel}
            className="px-4 py-2 text-sm rounded-lg border border-[#D9687A]/30 text-[#D9687A] hover:bg-[#F9C9C9] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
          >Cancel</button>
          <button
            type="button" onClick={onConfirm}
            className="px-4 py-2 text-sm rounded-lg bg-[#D9687A] text-[#FAF0EE] hover:bg-[#7D1535] transition-colors font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D1535]"
          >Reset Everything</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Sidebar
// ============================================================

const NAV_ITEMS = [
  { id: "problems", label: "Practice Problems", icon: "◉" },
  { id: "schedule", label: "7-Day Schedule", icon: "▦" },
  { id: "frameworks", label: "CARL & REACT", icon: "✦" },
];

function SidebarContent({ overallScore, stats, activeSection, setActiveSection, onReset, onClose }) {
  const progress = overallScore / 100;
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-serif font-bold text-[#7D1535] text-xl leading-tight">Amazon SDE</h1>
          {onClose && (
            <button type="button" onClick={onClose} className="p-1 rounded hover:bg-[#F9C9C9] text-[#D9687A] md:hidden focus:outline-none" aria-label="Close menu">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <p className="text-xs text-[#D9687A]/70 mb-7">Intern Interview Prep</p>

        {/* Circular progress ring */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <CircularProgress progress={progress} size={120} strokeWidth={12} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-bold text-2xl text-[#7D1535] leading-none">{overallScore}%</span>
            </div>
          </div>
          <p className="text-xs font-semibold text-[#7D1535] mt-3">Overall Readiness</p>
          <p className="text-xs text-[#D9687A]/70">{stats.solved} / {stats.total} problems solved</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id} type="button"
              onClick={() => { setActiveSection(item.id); onClose?.(); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A] ${
                activeSection === item.id
                  ? "bg-[#D9687A] text-[#7D1535] font-bold"
                  : "text-[#D9687A] hover:bg-[#F9C9C9] font-medium"
              }`}
              aria-current={activeSection === item.id ? "page" : undefined}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="px-4 pb-5 pt-3 border-t border-[#F9C9C9]">
        <button
          type="button"
          onClick={() => { onReset(); onClose?.(); }}
          className="w-full py-2 px-3 text-xs text-[#D9687A]/70 hover:text-[#7D1535] hover:bg-[#F9C9C9] rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
        >
          Reset All Progress
        </button>
      </div>
    </div>
  );
}

// ============================================================
// SECTION: Main Dashboard Component
// ============================================================

export default function StudyDashboard() {
  const allProblems = useMemo(() => PROBLEM_CATEGORIES.flatMap((c) => c.problems), []);

  const [studyData, setStudyData] = useState(() => loadFromStorage(allProblems));
  const [activeSection, setActiveSection] = useState("problems");
  const [highlightedProblem, setHighlightedProblem] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    saveToStorage(studyData);
  }, [studyData]);

  const stats = useMemo(() => {
    const entries = Object.values(studyData.problems);
    const solved = entries.filter((p) => p.status === "Solved").length;
    const inProgress = entries.filter((p) => p.status === "In Progress").length;
    const withConf = entries.filter((p) => p.confidence > 0);
    const avgConfidence = withConf.length > 0
      ? withConf.reduce((s, p) => s + p.confidence, 0) / withConf.length
      : 0;
    return { total: allProblems.length, solved, inProgress, avgConfidence };
  }, [studyData.problems, allProblems.length]);

  const overallScore = useMemo(() => {
    const { total, solved, inProgress, avgConfidence } = stats;
    const base = (solved * 2 + inProgress) / (total * 2);
    const final = base * 0.7 + (avgConfidence / 5) * 0.3;
    return Math.round(final * 100);
  }, [stats]);

  const handleUpdateStatus = useCallback((id, status) => {
    setStudyData((prev) => ({
      ...prev,
      problems: { ...prev.problems, [id]: { ...prev.problems[id], status } },
    }));
  }, []);

  const handleUpdateConfidence = useCallback((id, confidence) => {
    setStudyData((prev) => ({
      ...prev,
      problems: { ...prev.problems, [id]: { ...prev.problems[id], confidence } },
    }));
  }, []);

  const handleToggleDayComplete = useCallback((day) => {
    const key = `day${day}`;
    setStudyData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [key]: { complete: !(prev.schedule[key]?.complete ?? false) },
      },
    }));
  }, []);

  const handleReset = useCallback(() => {
    setStudyData(buildInitialData(allProblems));
    setShowResetModal(false);
  }, [allProblems]);

  const handleProblemClick = useCallback((id) => {
    setActiveSection("problems");
    setHighlightedProblem(id);
    setMobileMenuOpen(false);
    const timer = setTimeout(() => setHighlightedProblem(null), 3000);
    return () => clearTimeout(timer);
  }, []);

  const sidebarProps = {
    overallScore, stats, activeSection, setActiveSection,
    onReset: () => setShowResetModal(true),
  };

  return (
    <div className="min-h-screen bg-[#FAF0EE] flex font-sans">

      {/* Mobile backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 md:hidden" onClick={() => setMobileMenuOpen(false)} aria-hidden="true" />
      )}

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-60 bg-[#FAF0EE] border-r border-[#F9C9C9] z-30 overflow-hidden">
        <SidebarContent {...sidebarProps} />
      </aside>

      {/* Mobile slide-in sidebar */}
      <aside
        className={`md:hidden fixed left-0 top-0 bottom-0 w-72 bg-[#FAF0EE] border-r border-[#F9C9C9] z-30 overflow-hidden transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <SidebarContent {...sidebarProps} onClose={() => setMobileMenuOpen(false)} />
      </aside>

      {/* Main content */}
      <div className="flex-1 md:ml-60 flex flex-col min-h-screen">

        {/* Mobile top bar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#FAF0EE] border-b border-[#F9C9C9] sticky top-0 z-10">
          <button
            type="button" onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-[#F9C9C9] text-[#7D1535] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9687A]"
            aria-label="Open navigation menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-serif font-bold text-[#7D1535] text-lg">Amazon SDE Prep</span>
          <div className="w-9" />
        </header>

        {/* Page content */}
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8 max-w-5xl w-full">
          {activeSection === "problems" && (
            <ProblemsSection
              studyData={studyData}
              stats={stats}
              onUpdateStatus={handleUpdateStatus}
              onUpdateConfidence={handleUpdateConfidence}
              highlightedProblem={highlightedProblem}
            />
          )}
          {activeSection === "schedule" && (
            <ScheduleSection
              studyData={studyData}
              allProblems={allProblems}
              onToggleComplete={handleToggleDayComplete}
              onProblemClick={handleProblemClick}
            />
          )}
          {activeSection === "frameworks" && <FrameworksSection />}
        </main>
      </div>

      {showResetModal && (
        <ResetModal onConfirm={handleReset} onCancel={() => setShowResetModal(false)} />
      )}
    </div>
  );
}

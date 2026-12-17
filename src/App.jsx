import React, { useState, useEffect, useMemo } from 'react';
import {
  Play, Pause, RotateCcw, CheckCircle2, Circle, Star, Search,
  Code2, Lightbulb, Eye, EyeOff, Lock, Unlock, Terminal, BookOpen,
  LayoutDashboard, Download, Upload, ChevronRight, Shuffle, Flame, Clock
} from 'lucide-react';

const LANGUAGES = [
  { id: 'cpp', label: 'C++', ext: 'cpp' },
  { id: 'c', label: 'C', ext: 'c' },
  { id: 'java', label: 'Java', ext: 'java' },
  { id: 'python', label: 'Python 3', ext: 'py' },
  { id: 'javascript', label: 'JavaScript', ext: 'js' },
];

const ROADMAPS = [
  { id: 'sprint20', name: '20-Day Implementation Sprint', days: 20, desc: 'Focused on muscle memory: 3D arrays, Trees, Graphs, DP.' },
  { id: 'crash7', name: '7-Day Crash Course', days: 7, desc: 'High-yield patterns for quick interview prep.' },
  { id: 'mastery30', name: '30-Day Mastery Track', days: 30, desc: 'Balanced daily grind across all 9 core categories.' },
  { id: 'faang60', name: '60-Day FAANG Grind', days: 60, desc: 'Deep coverage of 300+ problems and edge cases.' },
  { id: 'topic', name: 'Topic-Wise Zero-to-Hero', days: 0, desc: 'Filter strictly by data structure or algorithm.' },
];

const CATEGORIES = [
  {
    id: 'Arrays & Sliding Window',
    prefix: 'ARR',
    topics: [
      'Two Sum', 'Best Time to Buy and Sell Stock', 'Contains Duplicate', 'Product of Array Except Self',
      'Maximum Subarray', 'Maximum Product Subarray', 'Find Minimum in Rotated Sorted Array', 'Search in Rotated Sorted Array',
      '3Sum', 'Container With Most Water', 'Trapping Rain Water', 'Subarray Sum Equals K',
      'Longest Substring Without Repeating Characters', 'Minimum Window Substring', 'Sliding Window Maximum',
      'Rotate Image (2D Matrix)', 'Spiral Matrix', 'Set Matrix Zeroes', 'Merge Intervals', 'Insert Interval',
      'Non-overlapping Intervals', 'Move Zeroes', 'Sort Colors (Dutch Flag)', 'Majority Element',
      'Longest Consecutive Sequence', 'First Missing Positive', 'Next Permutation', 'Jump Game', 'Jump Game II',
      'Gas Station', 'Find the Duplicate Number', 'K-th Largest Element in Array', 'Top K Frequent Elements',
      'Prefix Sum Range Query', '2D Prefix Sum Matrix', 'Subarrays with K Different Integers', 'Fruit Into Baskets',
      'Max Consecutive Ones III'
    ]
  },
  {
    id: '3D Arrays & State Space',
    prefix: '3DA',
    topics: [
      '3D Grid Initialization & Traversal', '3D Prefix Sum Query', '3D Matrix Transpose & Axis Swap',
      'Shortest Path in 3D Maze (BFS)', '3D Flood Fill Component Count', 'Cherry Pickup II (3D DP)',
      'Minimum Cost Path in 3D Grid', 'Connected Cubes in 3D Space', 'Surface Area of 3D Shapes',
      'Projection Area of 3D Shapes', '3D Sliding Window Maximum', 'Knapsack with Weight & Volume (3D DP)',
      'Stock Trading with K Transactions & State', 'Grid Path with K Obstacles Elimination',
      'Shortest Path Visiting All Nodes (Bitmask+Grid)', '3D Sudoku Slice Validator', 'Voxel Raycast Stepper',
      'Knight Probability in Chessboard', 'Out of Boundary Paths', 'Maximum Profit in Job Scheduling (State)',
      'Interleaving String (State Grid)', 'Dungeon Game 3D Variant', 'Cube Rotation 90 Degrees',
      'Subcube Sum Equals Target', '3D Boundary Traversal', 'Diagonal Slice Extraction in 3D',
      '3D Spiral Traversal', 'Water Trapped in 3D Voxel Basin', '3D Game of Life Step',
      'Minimum Jumps in 3D Space', '3D LCS (Three Strings)', '3D Edit Distance Variant',
      'Paint House III (3D DP)', 'Minimum Difficulty of a Job Schedule', 'Robot Paths with Fuel Constraint',
      '3D Shortest Bridge'
    ]
  },
  {
    id: 'Recursion & Backtracking',
    prefix: 'REC',
    topics: [
      'Subsets', 'Subsets II', 'Permutations', 'Permutations II', 'Combination Sum', 'Combination Sum II',
      'Combination Sum III', 'Letter Combinations of a Phone Number', 'Palindrome Partitioning', 'Word Search',
      'Word Search II', 'N-Queens', 'N-Queens II', 'Sudoku Solver', 'Rat in a Maze', 'Generate Parentheses',
      'Restore IP Addresses', 'Combinations', 'Target Sum', 'Expression Add Operators', 'Partition to K Equal Sum Subsets',
      'Beautiful Arrangement', 'Matchsticks to Square', 'Additive Number', 'Split Array into Fibonacci Sequence',
      'Tug of War', 'M-Coloring Problem', 'Hamiltonian Cycle', 'Knight Tour Problem', 'Unique Paths III',
      'Remove Invalid Parentheses', 'K-th Permutation Sequence', 'Gray Code', 'Decode Ways (Recursive)'
    ]
  },
  {
    id: 'Linked Lists, Stacks & Queues',
    prefix: 'LLQ',
    topics: [
      'Reverse Linked List', 'Reverse Linked List II', 'Merge Two Sorted Lists', 'Merge K Sorted Lists',
      'Linked List Cycle', 'Linked List Cycle II', 'Remove Nth Node From End', 'Reorder List',
      'Add Two Numbers', 'Copy List with Random Pointer', 'Intersection of Two Linked Lists', 'Palindrome Linked List',
      'Flatten a Multilevel Doubly Linked List', 'LRU Cache', 'LFU Cache', 'Reverse Nodes in k-Group',
      'Sort List (Merge Sort)', 'Rotate List', 'Valid Parentheses', 'Min Stack', 'Evaluate Reverse Polish Notation',
      'Daily Temperatures', 'Car Fleet', 'Largest Rectangle in Histogram', 'Maximal Rectangle',
      'Next Greater Element I', 'Next Greater Element II', 'Online Stock Span', 'Asteroid Collision',
      'Decode String', 'Basic Calculator', 'Basic Calculator II', 'Implement Queue using Stacks',
      'Implement Stack using Queues', 'Design Circular Queue', 'Rotten Oranges (BFS Queue)', 'Monotonic Queue Deque'
    ]
  },
  {
    id: 'Binary Trees & BST',
    prefix: 'TRE',
    topics: [
      'Preorder Traversal (Recursive & Iterative)', 'Inorder Traversal (Recursive & Iterative)',
      'Postorder Traversal (Recursive & Iterative)', 'Level Order Traversal', 'Zigzag Level Order Traversal',
      'Maximum Depth of Binary Tree', 'Minimum Depth of Binary Tree', 'Diameter of Binary Tree',
      'Balanced Binary Tree', 'Same Tree', 'Invert Binary Tree', 'Subtree of Another Tree',
      'Symmetric Tree', 'Lowest Common Ancestor of Binary Tree', 'Lowest Common Ancestor of BST',
      'Binary Tree Right Side View', 'Binary Tree Left Side View', 'Top View of Binary Tree',
      'Bottom View of Binary Tree', 'Vertical Order Traversal', 'Boundary Traversal of Binary Tree',
      'Binary Tree Maximum Path Sum', 'Path Sum', 'Path Sum II', 'Path Sum III',
      'Construct Tree from Preorder & Inorder', 'Construct Tree from Inorder & Postorder',
      'Serialize and Deserialize Binary Tree', 'Validate Binary Search Tree', 'Kth Smallest Element in BST',
      'Insert into a Binary Search Tree', 'Delete Node in a BST', 'Convert Sorted Array to BST',
      'Flatten Binary Tree to Linked List', 'Populating Next Right Pointers', 'Count Good Nodes in Binary Tree',
      'All Nodes Distance K in Binary Tree', 'Burn a Binary Tree from Target', 'Morris Inorder Traversal'
    ]
  },
  {
    id: 'Heaps & Priority Queues',
    prefix: 'HEP',
    topics: [
      'Implement Min Heap from Scratch', 'Implement Max Heap from Scratch', 'Kth Largest Element in a Stream',
      'Last Stone Weight', 'K Closest Points to Origin', 'Top K Frequent Words', 'Task Scheduler',
      'Find Median from Data Stream', 'Sliding Window Median', 'Reorganize String', 'Merge K Sorted Arrays',
      'Smallest Range Covering Elements from K Lists', 'K Pairs with Smallest Sums', 'IPO (Two Heaps)',
      'Meeting Rooms II', 'Minimum Cost to Connect Sticks', 'Ugly Number II', 'Single-Threaded CPU',
      'Sort Characters By Frequency', 'Furthest Building You Can Reach', 'Maximum Performance of a Team',
      'Minimum Deviation in Array', 'Process Tasks Using Servers', 'Take K of Each Character',
      'Distant Barcodes', 'K-th Smallest Prime Fraction', 'Swim in Rising Water (PQ)', 'Trapping Rain Water II (Heap)',
      'Seat Reservation Manager', 'Design Twitter', 'Total Cost to Hire K Workers', 'Maximum Subsequence Score'
    ]
  },
  {
    id: 'Graphs & Traversals',
    prefix: 'GRF',
    topics: [
      'Build Adjacency List & Matrix', 'DFS Traversal of Graph', 'BFS Traversal of Graph',
      'Number of Islands', 'Max Area of Island', 'Flood Fill', 'Clone Graph', 'Pacific Atlantic Water Flow',
      'Surrounded Regions', 'Walls and Gates', 'Number of Connected Components', 'Number of Provinces',
      'Graph Valid Tree', 'Detect Cycle in Undirected Graph', 'Detect Cycle in Directed Graph',
      'Is Graph Bipartite?', 'Course Schedule (Topo Sort)', 'Course Schedule II', 'Alien Dictionary',
      'Find Eventual Safe States', 'Parallel Courses', 'Word Ladder', 'Word Ladder II',
      'Open the Lock', 'Shortest Bridge', 'Shortest Path in Binary Matrix', '01 Matrix',
      'As Far from Land as Possible', 'Keys and Rooms', 'Evaluate Division', 'Accounts Merge',
      'Redundant Connection', 'Redundant Connection II', 'Critical Connections (Tarjan Bridges)',
      'Articulation Points', 'Strongly Connected Components (Kosaraju)', 'Reconstruct Itinerary', 'Snakes and Ladders'
    ]
  },
  {
    id: 'Shortest Path, DSU & MST',
    prefix: 'SPM',
    topics: [
      'Dijkstra Algorithm (Priority Queue)', 'Bellman-Ford Algorithm', 'Floyd-Warshall Algorithm',
      'Cheapest Flights Within K Stops', 'Network Delay Time', 'Path With Minimum Effort',
      'Path with Maximum Probability', 'Find the City With Smallest Number of Neighbors',
      'Minimum Cost to Reach Destination in Time', 'Second Minimum Time to Reach Destination',
      'Disjoint Set Union (Path Compression + Rank)', 'Kruskal MST Algorithm', 'Prim MST Algorithm',
      'Min Cost to Connect All Points', 'Number of Operations to Make Network Connected',
      'Most Stones Removed with Same Row or Column', 'Satisfiability of Equality Equations',
      'Checking Existence of Edge Length Limited Paths', 'Optimize Water Distribution in a Village',
      'Smallest String With Swaps', 'Regions Cut By Slashes', 'Sentence Similarity II',
      'Largest Component Size by Common Factor', 'Making A Large Island', 'Number of Islands II',
      'Connecting Cities With Minimum Cost', 'Minimum Weighted Subgraph With Required Paths',
      'Design Graph With Shortest Path Calculator', 'Shortest Path with Alternating Colors',
      'Minimum Obstacle Removal to Reach Corner', 'Reachable Nodes In Subdivided Graph', 'Maximum Minimum Path Value'
    ]
  },
  {
    id: 'Dynamic Programming',
    prefix: 'DYN',
    topics: [
      'Climbing Stairs', 'Min Cost Climbing Stairs', 'House Robber', 'House Robber II', 'House Robber III',
      'Decode Ways', 'Coin Change', 'Coin Change II', 'Longest Increasing Subsequence', 'Number of LIS',
      'Longest Common Subsequence', 'Edit Distance', 'Distinct Subsequences', 'Longest Palindromic Substring',
      'Palindromic Substrings', 'Longest Palindromic Subsequence', 'Word Break', 'Word Break II',
      'Partition Equal Subset Sum', '0/1 Knapsack', 'Unbounded Knapsack', 'Rod Cutting Problem',
      'Unique Paths', 'Unique Paths II', 'Minimum Path Sum', 'Triangle', 'Maximal Square',
      'Burst Balloons', 'Matrix Chain Multiplication', 'Egg Dropping Problem', 'Wildcard Matching',
      'Regular Expression Matching', 'Best Time to Buy/Sell Stock with Cooldown', 'Stock III (At Most 2)',
      'Stock IV (At Most K)', 'Frog Jump', 'Jump Game (DP)', 'Minimum Falling Path Sum'
    ]
  }
];

function getStarterCode(lang, problem) {
  const fnName = 'solve';
  if (lang === 'cpp') {
    return `#include <bits/stdc++.h>
using namespace std;

// Problem: ${problem.title}
// Category: ${problem.category} | Difficulty: ${problem.difficulty}
// Write your implementation from scratch below.

class Solution {
public:
    void ${fnName}() {
        // TODO: Implement ${problem.title}
        
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    Solution sol;
    sol.${fnName}();
    return 0;
}
`;
  }
  if (lang === 'c') {
    return `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// Problem: ${problem.title}
// Category: ${problem.category} | Difficulty: ${problem.difficulty}

void ${fnName}() {
    // TODO: Implement ${problem.title}
    
}

int main() {
    ${fnName}();
    return 0;
}
`;
  }
  if (lang === 'java') {
    return `import java.util.*;

// Problem: ${problem.title}
// Category: ${problem.category} | Difficulty: ${problem.difficulty}

public class Solution {
    public void ${fnName}() {
        // TODO: Implement ${problem.title}
        
    }

    public static void main(String[] args) {
        new Solution().${fnName}();
    }
}
`;
  }
  if (lang === 'python') {
    return `# Problem: ${problem.title}
# Category: ${problem.category} | Difficulty: ${problem.difficulty}

class Solution:
    def ${fnName}(self):
        # TODO: Implement ${problem.title}
        pass

if __name__ == "__main__":
    Solution().${fnName}()
`;
  }
  return `// Problem: ${problem.title}
// Category: ${problem.category} | Difficulty: ${problem.difficulty}

function ${fnName}() {
  // TODO: Implement ${problem.title}
  
}

${fnName}();
`;
}

function buildProblems() {
  const list = [];
  let globalId = 1;
  CATEGORIES.forEach((cat, catIdx) => {
    cat.topics.forEach((title, idx) => {
      const diff = idx < cat.topics.length * 0.3 ? 'Easy' : idx < cat.topics.length * 0.78 ? 'Medium' : 'Hard';
      const day20 = Math.min(20, Math.floor(((globalId - 1) / 322) * 20) + 1);
      const day7 = Math.min(7, Math.floor(((globalId - 1) / 322) * 7) + 1);
      const day30 = Math.min(30, Math.floor(((globalId - 1) / 322) * 30) + 1);
      const day60 = Math.min(60, Math.floor(((globalId - 1) / 322) * 60) + 1);

      list.push({
        id: `${cat.prefix}-${String(idx + 1).padStart(2, '0')}`,
        num: globalId++,
        title,
        category: cat.id,
        difficulty: diff,
        days: { sprint20: day20, crash7: day7, mastery30: day30, faang60: day60, topic: catIdx + 1 },
        prompt: `Implement **${title}** from scratch without looking at any reference. Focus on clean indexing, base cases, and edge-case handling (${diff} implementation drill).`,
        constraints: [
          'Input size may reach up to 10^5 (optimize beyond brute force if possible).',
          'Handle empty inputs, single elements, and boundary coordinates.',
          'Trace time and space complexity after writing your code.',
        ],
        hints: [
          `Hint 1 (Pattern): This belongs to the "${cat.id}" pattern family. Think about what state you actually need to track.`,
          `Hint 2 (Data Structure): Decide your primary container first (e.g., visited set, queue, monotonic stack, or state array) before writing loops.`,
          `Hint 3 (Edge Case): Check off-by-one bounds, empty/null inputs, and base cases before running.`,
        ],
        approach: `1. Define the state or invariant clearly for "${title}".\n2. Write out the base case / initialization first.\n3. Implement the core transition or traversal loop.\n4. Dry-run a tiny example (2–4 elements or a 2x2 grid) by hand in the Scratchpad.`,
      });
    });
  });
  return list;
}

const PROBLEMS = buildProblems();

const STORAGE_KEY = 'dsa_forge_practice_v2';
const DAILY_GOAL_SECONDS = 3 * 60 * 60; // 3 hours

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    solved: {},
    starred: {},
    code: {},
    notes: {},
    timerSeconds: 0,
    roadmap: 'sprint20',
    lang: 'cpp',
  };
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeId, setActiveId] = useState(PROBLEMS[0].id);
  const [view, setView] = useState('ide'); // 'ide' | 'dashboard'
  const [search, setSearch] = useState('');
  const [filterDiff, setFilterDiff] = useState('All');
  const [filterCat, setFilterCat] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [timerRunning, setTimerRunning] = useState(false);
  const [bottomTab, setBottomTab] = useState('console'); // 'console' | 'notes'
  const [sideTab, setSideTab] = useState('problem'); // 'problem' | 'hints' | 'solution'
  const [hintsRevealed, setHintsRevealed] = useState({});
  const [solutionUnlocked, setSolutionUnlocked] = useState({});
  const [consoleOutput, setConsoleOutput] = useState('Ready. Write your implementation from scratch and click Run / Dry-Run.');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setState((s) => ({ ...s, timerSeconds: s.timerSeconds + 1 }));
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const activeProblem = useMemo(
    () => PROBLEMS.find((p) => p.id === activeId) || PROBLEMS[0],
    [activeId]
  );

  const codeKey = `${activeProblem.id}__${state.lang}`;
  const currentCode = state.code[codeKey] !== undefined
    ? state.code[codeKey]
    : getStarterCode(state.lang, activeProblem);

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter((p) => {
      if (filterDiff !== 'All' && p.difficulty !== filterDiff) return false;
      if (filterCat !== 'All' && p.category !== filterCat) return false;
      if (filterStatus === 'Solved' && !state.solved[p.id]) return false;
      if (filterStatus === 'Unsolved' && state.solved[p.id]) return false;
      if (filterStatus === 'Starred' && !state.starred[p.id]) return false;
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.id.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [search, filterDiff, filterCat, filterStatus, state.solved, state.starred]);

  const solvedCount = Object.values(state.solved).filter(Boolean).length;
  const timerPct = Math.min(100, (state.timerSeconds / DAILY_GOAL_SECONDS) * 100);
  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleCodeChange = (val) => {
    setState((s) => ({ ...s, code: { ...s.code, [codeKey]: val } }));
  };

  const handleResetCode = () => {
    setState((s) => {
      const nextCode = { ...s.code };
      delete nextCode[codeKey];
      return { ...s, code: nextCode };
    });
    setConsoleOutput(`Reset ${activeProblem.id} (${state.lang.toUpperCase()}) back to blank starter code.`);
  };

  const toggleSolved = (id) => {
    setState((s) => ({ ...s, solved: { ...s.solved, [id]: !s.solved[id] } }));
  };

  const toggleStar = (id) => {
    setState((s) => ({ ...s, starred: { ...s.starred, [id]: !s.starred[id] } }));
  };

  const pickRandom = () => {
    const pool = filteredProblems.length ? filteredProblems : PROBLEMS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveId(pick.id);
    setView('ide');
    setSideTab('problem');
  };

  const handleRun = () => {
    const lines = currentCode.split('\n').filter((l) => l.trim() && !l.trim().startsWith('//') && !l.trim().startsWith('#')).length;
    setBottomTab('console');
    setConsoleOutput(
      `[DRY-RUN CHECK • ${state.lang.toUpperCase()}]\n` +
      `Problem: ${activeProblem.id} — ${activeProblem.title}\n` +
      `Non-comment lines written: ${lines}\n\n` +
      `Note: Browser sandbox performs structural dry-run checks only.\n` +
      `To compile natively with gcc/g++/javac/python3, run locally.\n` +
      `Self-check checklist:\n` +
      `  [ ] Handles empty / min boundary input?\n` +
      `  [ ] Loop bounds safe (no out-of-range indexing)?\n` +
      `  [ ] Time & Space complexity documented in Scratchpad?`
    );
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-forge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        setState((s) => ({ ...s, ...parsed }));
      } catch {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const revealedCount = hintsRevealed[activeProblem.id] || 0;
  const isUnlocked = !!solutionUnlocked[activeProblem.id];

  return (
    <div className="h-screen flex flex-col bg-black text-zinc-100 overflow-hidden">
      {/* Top Navbar */}
      <header className="h-14 border-b border-zinc-800 bg-zinc-950 px-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-white text-black flex items-center justify-center font-bold text-sm">▲</div>
          <div>
            <div className="text-sm font-semibold tracking-tight leading-none">DSA Forge</div>
            <div className="text-[11px] text-zinc-500 mt-0.5">Practice-First IDE • {PROBLEMS.length} Problems</div>
          </div>

          <div className="hidden md:flex items-center gap-1 ml-4 bg-zinc-900 border border-zinc-800 rounded-md p-0.5">
            <button
              onClick={() => setView('ide')}
              className={`px-3 py-1 text-xs rounded flex items-center gap-1.5 ${view === 'ide' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              <Code2 className="w-3.5 h-3.5" /> IDE
            </button>
            <button
              onClick={() => setView('dashboard')}
              className={`px-3 py-1 text-xs rounded flex items-center gap-1.5 ${view === 'dashboard' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" /> Progress ({solvedCount}/{PROBLEMS.length})
            </button>
          </div>
        </div>

        {/* 3-Hour Daily Timer */}
        <div className="flex items-center gap-3">
          <select
            value={state.roadmap}
            onChange={(e) => setState((s) => ({ ...s, roadmap: e.target.value }))}
            className="hidden sm:block bg-zinc-900 border border-zinc-800 text-xs rounded-md px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-zinc-600"
          >
            {ROADMAPS.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>

          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-md px-2.5 py-1">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-xs">{formatTime(state.timerSeconds)}</span>
            <span className="text-[10px] text-zinc-500">/ 03:00:00 ({Math.round(timerPct)}%)</span>
            <button
              onClick={() => setTimerRunning((v) => !v)}
              className="p-1 rounded hover:bg-zinc-800 text-zinc-200"
              title={timerRunning ? 'Pause timer' : 'Start 3-hour session'}
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => { setTimerRunning(false); setState((s) => ({ ...s, timerSeconds: 0 })); }}
              className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white"
              title="Reset daily timer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </header>

      {view === 'dashboard' ? (
        <main className="flex-1 overflow-y-auto p-6 max-w-6xl mx-auto w-full">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-semibold">Progress & Roadmaps</h1>
              <p className="text-sm text-zinc-400 mt-1">All progress, blank/solved code, and notes persist locally in your browser.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={exportProgress} className="px-3 py-1.5 text-xs border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 rounded-md flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Export JSON
              </button>
              <label className="px-3 py-1.5 text-xs border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 rounded-md flex items-center gap-1.5 cursor-pointer">
                <Upload className="w-3.5 h-3.5" /> Import JSON
                <input type="file" accept="application/json" onChange={importProgress} className="hidden" />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950">
              <div className="text-xs text-zinc-500">Total Solved</div>
              <div className="text-2xl font-semibold mt-1">{solvedCount} <span className="text-sm text-zinc-500">/ {PROBLEMS.length}</span></div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950">
              <div className="text-xs text-zinc-500">Today's 3hr Goal</div>
              <div className="text-2xl font-semibold mt-1 text-emerald-400">{Math.round(timerPct)}%</div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950">
              <div className="text-xs text-zinc-500">Starred for Review</div>
              <div className="text-2xl font-semibold mt-1 text-amber-400">{Object.values(state.starred).filter(Boolean).length}</div>
            </div>
            <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950">
              <div className="text-xs text-zinc-500">Active Roadmap</div>
              <div className="text-sm font-medium mt-2">{ROADMAPS.find((r) => r.id === state.roadmap)?.name}</div>
            </div>
          </div>

          <h2 className="text-sm font-semibold text-zinc-300 mb-3">Category Breakdown</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => {
              const catProblems = PROBLEMS.filter((p) => p.category === cat.id);
              const done = catProblems.filter((p) => state.solved[p.id]).length;
              const pct = Math.round((done / catProblems.length) * 100);
              return (
                <div key={cat.id} className="p-4 rounded-lg border border-zinc-800 bg-zinc-950">
                  <div className="flex items-center justify-between text-sm font-medium">
                    <span className="truncate">{cat.id}</span>
                    <span className="text-xs text-zinc-400">{done}/{catProblems.length}</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-white transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <button
                    onClick={() => { setFilterCat(cat.id); setView('ide'); }}
                    className="mt-3 text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                  >
                    Practice category <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar: Problem Bank */}
          <aside className="w-72 border-r border-zinc-800 bg-zinc-950 flex flex-col shrink-0">
            <div className="p-3 border-b border-zinc-800 space-y-2">
              <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-md px-2.5 py-1.5">
                <Search className="w-3.5 h-3.5 text-zinc-500" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search 320+ problems..."
                  className="bg-transparent text-xs w-full focus:outline-none text-zinc-100 placeholder-zinc-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <select
                  value={filterDiff}
                  onChange={(e) => setFilterDiff(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 text-[11px] rounded px-1.5 py-1 text-zinc-300"
                >
                  <option value="All">All Levels</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 text-[11px] rounded px-1.5 py-1 text-zinc-300"
                >
                  <option value="All">All Status</option>
                  <option value="Unsolved">Unsolved</option>
                  <option value="Solved">Solved</option>
                  <option value="Starred">Starred</option>
                </select>
              </div>
              <div className="flex gap-1.5">
                <select
                  value={filterCat}
                  onChange={(e) => setFilterCat(e.target.value)}
                  className="bg-zinc-900 border border-zinc-800 text-[11px] rounded px-1.5 py-1 text-zinc-300 flex-1 min-w-0"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.id}</option>
                  ))}
                </select>
                <button
                  onClick={pickRandom}
                  title="Random Problem"
                  className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded hover:bg-zinc-800 text-zinc-300"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-zinc-900">
              {filteredProblems.map((p) => {
                const isActive = p.id === activeProblem.id;
                const isDone = !!state.solved[p.id];
                return (
                  <button
                    key={p.id}
                    onClick={() => { setActiveId(p.id); setSideTab('problem'); }}
                    className={`w-full text-left px-3 py-2.5 flex items-start gap-2 transition ${isActive ? 'bg-zinc-900 border-l-2 border-white' : 'hover:bg-zinc-900/50'}`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Circle className="w-3.5 h-3.5 text-zinc-600" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium truncate text-zinc-200">{p.title}</div>
                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-zinc-500">
                        <span className="font-mono">{p.id}</span>
                        <span>•</span>
                        <span className={p.difficulty === 'Easy' ? 'text-emerald-400' : p.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'}>
                          {p.difficulty}
                        </span>
                        {state.roadmap !== 'topic' && (
                          <>
                            <span>•</span>
                            <span>Day {p.days[state.roadmap]}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Center Panel: Problem, Hints & Locked Approach */}
          <section className="w-96 border-r border-zinc-800 bg-black flex flex-col shrink-0">
            <div className="h-10 border-b border-zinc-800 flex items-center px-2 gap-1 bg-zinc-950">
              <button
                onClick={() => setSideTab('problem')}
                className={`px-2.5 py-1 text-xs rounded flex items-center gap-1 ${sideTab === 'problem' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                <BookOpen className="w-3 h-3" /> Problem
              </button>
              <button
                onClick={() => setSideTab('hints')}
                className={`px-2.5 py-1 text-xs rounded flex items-center gap-1 ${sideTab === 'hints' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                <Lightbulb className="w-3 h-3" /> Hints ({revealedCount}/3)
              </button>
              <button
                onClick={() => setSideTab('solution')}
                className={`px-2.5 py-1 text-xs rounded flex items-center gap-1 ${sideTab === 'solution' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                {isUnlocked ? <Unlock className="w-3 h-3 text-amber-400" /> : <Lock className="w-3 h-3" />} Approach
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono text-zinc-500">{activeProblem.id} • {activeProblem.category}</div>
                  <h2 className="text-lg font-semibold mt-0.5 leading-snug">{activeProblem.title}</h2>
                </div>
                <button onClick={() => toggleStar(activeProblem.id)} className="p-1.5 rounded hover:bg-zinc-900">
                  <Star className={`w-4 h-4 ${state.starred[activeProblem.id] ? 'fill-amber-400 text-amber-400' : 'text-zinc-500'}`} />
                </button>
              </div>

              {sideTab === 'problem' && (
                <>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Implement <strong className="text-white">{activeProblem.title}</strong> from scratch. Build your own test cases in <code className="text-xs bg-zinc-900 px-1 py-0.5 rounded">main()</code> or trace them in the Scratchpad below.
                  </p>
                  <div className="p-3 rounded-lg border border-zinc-800 bg-zinc-950">
                    <div className="text-xs font-semibold text-zinc-400 mb-2">Practice Checklist</div>
                    <ul className="space-y-1.5 text-xs text-zinc-300 list-disc pl-4">
                      {activeProblem.constraints.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                  <button
                    onClick={() => toggleSolved(activeProblem.id)}
                    className={`w-full py-2 rounded-md text-xs font-medium flex items-center justify-center gap-2 border ${state.solved[activeProblem.id] ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' : 'bg-white text-black border-white hover:bg-zinc-200'}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {state.solved[activeProblem.id] ? 'Marked as Solved (Click to Unmark)' : 'Mark Problem as Solved'}
                  </button>
                </>
              )}

              {sideTab === 'hints' && (
                <div className="space-y-3">
                  <p className="text-xs text-zinc-400">Unlock one hint at a time so you stay in problem-solving mode.</p>
                  {activeProblem.hints.map((h, i) => {
                    const shown = i < revealedCount;
                    return (
                      <div key={i} className="p-3 rounded-lg border border-zinc-800 bg-zinc-950">
                        {shown ? (
                          <p className="text-xs text-zinc-200 leading-relaxed">{h}</p>
                        ) : (
                          <button
                            onClick={() => setHintsRevealed((prev) => ({ ...prev, [activeProblem.id]: i + 1 }))}
                            className="w-full text-xs text-zinc-400 hover:text-white flex items-center justify-center gap-1.5 py-1"
                          >
                            <Eye className="w-3.5 h-3.5" /> Reveal Hint {i + 1}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {sideTab === 'solution' && (
                <div className="space-y-3">
                  {!isUnlocked ? (
                    <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950 text-center space-y-3">
                      <Lock className="w-6 h-6 text-zinc-500 mx-auto" />
                      <p className="text-xs text-zinc-400">
                        Locked to protect your practice. Try writing the code from scratch and checking all 3 hints first.
                      </p>
                      <button
                        onClick={() => setSolutionUnlocked((prev) => ({ ...prev, [activeProblem.id]: true }))}
                        className="px-3 py-1.5 text-xs bg-zinc-800 hover:bg-zinc-700 text-white rounded-md"
                      >
                        Unlock Step-by-Step Approach
                      </button>
                    </div>
                  ) : (
                    <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-950 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-amber-400">Implementation Blueprint</span>
                        <button
                          onClick={() => setSolutionUnlocked((prev) => ({ ...prev, [activeProblem.id]: false }))}
                          className="text-[11px] text-zinc-500 hover:text-white flex items-center gap-1"
                        >
                          <EyeOff className="w-3 h-3" /> Lock
                        </button>
                      </div>
                      <pre className="text-xs text-zinc-200 whitespace-pre-wrap leading-relaxed font-sans">{activeProblem.approach}</pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Right Panel: Code Editor & Console */}
          <main className="flex-1 flex flex-col min-w-0 bg-black">
            <div className="h-10 border-b border-zinc-800 bg-zinc-950 px-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-1">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setState((s) => ({ ...s, lang: l.id }))}
                    className={`px-2.5 py-1 text-xs rounded ${state.lang === l.id ? 'bg-zinc-800 text-white font-medium' : 'text-zinc-400 hover:text-white'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetCode}
                  className="px-2.5 py-1 text-xs border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 rounded text-zinc-300 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset Blank
                </button>
                <button
                  onClick={handleRun}
                  className="px-3 py-1 text-xs bg-white text-black hover:bg-zinc-200 rounded font-medium flex items-center gap-1"
                >
                  <Play className="w-3 h-3" /> Dry-Run
                </button>
              </div>
            </div>

            <textarea
              value={currentCode}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck={false}
              className="flex-1 w-full bg-[#050505] text-zinc-100 font-mono text-sm p-4 resize-none focus:outline-none leading-relaxed"
            />

            {/* Bottom Console & Scratchpad */}
            <div className="h-44 border-t border-zinc-800 bg-zinc-950 flex flex-col shrink-0">
              <div className="h-8 border-b border-zinc-800 px-3 flex items-center gap-2">
                <button
                  onClick={() => setBottomTab('console')}
                  className={`text-xs flex items-center gap-1 px-2 py-0.5 rounded ${bottomTab === 'console' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
                >
                  <Terminal className="w-3 h-3" /> Console
                </button>
                <button
                  onClick={() => setBottomTab('notes')}
                  className={`text-xs flex items-center gap-1 px-2 py-0.5 rounded ${bottomTab === 'notes' ? 'bg-zinc-800 text-white' : 'text-zinc-400'}`}
                >
                  <Flame className="w-3 h-3" /> Scratchpad & Complexity Notes
                </button>
              </div>
              {bottomTab === 'console' ? (
                <pre className="flex-1 p-3 font-mono text-xs text-zinc-300 overflow-y-auto whitespace-pre-wrap">{consoleOutput}</pre>
              ) : (
                <textarea
                  value={state.notes[activeProblem.id] || ''}
                  onChange={(e) => setState((s) => ({ ...s, notes: { ...s.notes, [activeProblem.id]: e.target.value } }))}
                  placeholder="Write your dry-run trace, time/space complexity, and edge cases here..."
                  className="flex-1 w-full bg-zinc-950 text-zinc-200 font-mono text-xs p-3 resize-none focus:outline-none"
                />
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

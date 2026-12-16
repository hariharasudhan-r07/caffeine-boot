import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  GitCommit,
  Flame,
  Star,
  ExternalLink,
  Users,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function StatsView() {
  const { githubUsername, github: fallback } = portfolioData;

  const [stats, setStats] = useState({
    repos: fallback.repos,
    followers: fallback.followers,
    recentCommits: fallback.recentCommits,
    streakDays: fallback.streakDays,
    heatmap: fallback.heatmap.flat(),
    sparkline: fallback.sparkline,
    topRepos: fallback.fallbackRepos,
    isLive: false,
  });

  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    if (!githubUsername) return;
    const controller = new AbortController();

    async function fetchAllStats() {
      try {
        const [userRes, eventsRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(githubUsername)}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(githubUsername)}/events/public?per_page=100`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?sort=updated&per_page=4`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            }
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub API ${userRes.status}`);
        }

        const userData = await userRes.json();
        const eventsData = eventsRes.ok ? await eventsRes.json() : [];
        const reposData = reposRes.ok ? await reposRes.json() : [];

        const now = new Date();
        const dayCounts = new Array(35).fill(0);
        let commitTotal = 0;

        if (Array.isArray(eventsData)) {
          eventsData.forEach((ev) => {
            const evDate = new Date(ev.created_at);
            const diffDays = Math.floor(
              (now.getTime() - evDate.getTime()) / (1000 * 60 * 60 * 24)
            );
            const weight =
              ev.type === 'PushEvent'
                ? Math.max(1, ev.payload?.size || ev.payload?.commits?.length || 1)
                : 1;

            if (ev.type === 'PushEvent') commitTotal += weight;
            if (diffDays >= 0 && diffDays < 35) {
              dayCounts[34 - diffDays] += weight;
            }
          });
        }

        const hasLiveEvents = dayCounts.some((c) => c > 0);
        const maxCount = Math.max(...dayCounts, 1);

        const liveHeatmap = hasLiveEvents
          ? dayCounts.map((count) => {
              if (count === 0) return 0;
              const r = count / maxCount;
              if (r <= 0.25) return 1;
              if (r <= 0.6) return 2;
              if (r <= 0.85) return 3;
              return 4;
            })
          : fallback.heatmap.flat();

        const liveSparkline = hasLiveEvents
          ? Array.from({ length: 12 }, (_, idx) => {
              const start = Math.floor((idx * 35) / 12);
              const end = Math.floor(((idx + 1) * 35) / 12);
              return dayCounts.slice(start, end).reduce((s, n) => s + n, 0);
            })
          : fallback.sparkline;

        let streak = 0;
        for (let i = dayCounts.length - 1; i >= 0; i--) {
          if (dayCounts[i] > 0) streak++;
          else if (streak > 0) break;
        }

        const mappedRepos =
          Array.isArray(reposData) && reposData.length > 0
            ? reposData.map((r) => ({
                name: r.name,
                language: r.language || 'Code',
                stars: r.stargazers_count || 0,
                forks: r.forks_count || 0,
                url: r.html_url,
              }))
            : fallback.fallbackRepos;

        setStats({
          repos: typeof userData.public_repos === 'number' ? userData.public_repos : fallback.repos,
          followers: typeof userData.followers === 'number' ? userData.followers : fallback.followers,
          recentCommits: commitTotal > 0 ? commitTotal : fallback.recentCommits,
          streakDays: streak > 0 ? streak : fallback.streakDays,
          heatmap: liveHeatmap,
          sparkline: liveSparkline,
          topRepos: mappedRepos,
          isLive: true,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStats((prev) => ({ ...prev, isLive: false }));
        }
      }
    }

    fetchAllStats();
    return () => controller.abort();
  }, [githubUsername, fallback]);

  const cellColor = (level) => {
    switch (level) {
      case 0:
        return 'bg-[#1A1A1A]';
      case 1:
        return 'bg-[#7A2900]';
      case 2:
      case 3:
        return 'bg-[#FF5500]';
      case 4:
      default:
        return 'bg-[#FFFFFF]';
    }
  };

  const sparkPoints = useMemo(() => {
    const vals = stats.sparkline;
    const max = Math.max(...vals);
    const min = Math.min(...vals);
    const w = 240;
    const h = 44;
    return vals
      .map((v, i) => {
        const x = (i / (vals.length - 1)) * w;
        const y = h - ((v - min) / (max - min || 1)) * (h - 8) - 4;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [stats.sparkline]);

  return (
    <div className="space-y-4">
      {/* Header Telemetry Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              stats.isLive ? 'bg-[#FF5500] shadow-[0_0_8px_#FF5500]' : 'bg-white/50'
            }`}
          />
          <span className="font-mono text-xs font-bold text-white">
            github.com/{githubUsername}
          </span>
          <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-[#111111] border border-[#262626] text-white/60">
            {stats.isLive ? 'LIVE REST API' : 'CACHED SNAPSHOT'}
          </span>
        </div>

        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#FF5500] hover:underline"
        >
          Open Profile <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* 4 Key Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <StatCard icon={FolderGit2} label="PUBLIC REPOS" value={stats.repos} accent />
        <StatCard icon={GitCommit} label="RECENT COMMITS" value={`+${stats.recentCommits}`} />
        <StatCard icon={Users} label="FOLLOWERS" value={stats.followers} />
        <StatCard icon={Flame} label="ACTIVE STREAK" value={`${stats.streakDays}d`} accent />
      </div>

      {/* Heatmap & Velocity Sparkline */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        <div className="md:col-span-7 rounded-2xl bg-[#111111] border border-[#262626] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">
              35-Day Activity Matrix
            </span>
            <span className="font-mono text-[9px] text-[#FF5500]">
              {hoveredDay !== null
                ? `DAY ${hoveredDay.idx + 1}: LVL ${hoveredDay.level}`
                : '#1A1A1A → #FF5500 → #FFF'}
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {stats.heatmap.map((level, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.15 }}
                onMouseEnter={() => setHoveredDay({ idx, level })}
                onMouseLeave={() => setHoveredDay(null)}
                className={`h-5 md:h-6 rounded-[4px] ${cellColor(level)} transition-colors`}
              />
            ))}
          </div>
        </div>

        <div className="md:col-span-5 rounded-2xl bg-[#111111] border border-[#262626] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] font-bold text-white uppercase tracking-wider">
              Commit Velocity
            </span>
            <span className="font-mono text-[9px] text-white/50">12 BUCKETS</span>
          </div>
          <svg
            viewBox="0 0 240 44"
            className="w-full h-16 overflow-visible my-auto"
            aria-label="GitHub commit velocity sparkline"
          >
            <polyline
              fill="none"
              stroke="#FF5500"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparkPoints}
            />
          </svg>
          <div className="pt-2 border-t border-[#1f1f1f] font-mono text-[9px] text-white/50 flex justify-between">
            <span>T-35D</span>
            <span className="text-[#FF5500]">TODAY</span>
          </div>
        </div>
      </div>

      {/* Recently Updated / Top Repositories */}
      <div className="rounded-2xl bg-[#111111] border border-[#262626] p-4">
        <div className="font-mono text-[10px] font-bold text-white uppercase tracking-wider mb-3">
          Recent Public Repositories
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {stats.topRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url || `https://github.com/${githubUsername}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-black/80 border border-[#222222] hover:border-[#FF5500]/60 p-3 flex items-center justify-between gap-2 transition-colors"
            >
              <div className="min-w-0">
                <div className="font-mono text-xs font-bold text-white truncate">
                  {repo.name}
                </div>
                <div className="font-mono text-[9px] text-[#FF5500] mt-0.5">
                  {repo.language}
                </div>
              </div>
              <div className="flex items-center gap-2 font-mono text-[10px] text-white/70 shrink-0">
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 text-[#FF5500]" />
                  {repo.stars}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent = false }) {
  return (
    <div className="rounded-2xl bg-[#111111] border border-[#262626] p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] text-white/50 tracking-wider">
          {label}
        </span>
        <Icon className="w-3.5 h-3.5 text-[#FF5500]" />
      </div>
      <div
        className={`mt-1.5 font-mono text-lg font-bold tabular-nums ${
          accent ? 'text-[#FF5500]' : 'text-white'
        }`}
      >
        {value}
      </div>
    </div>
  );
}

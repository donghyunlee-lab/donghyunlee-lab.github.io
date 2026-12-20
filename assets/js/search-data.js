// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "dropdown-professor",
              title: "Professor",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/professor/";
              },
            },{id: "dropdown-members",
              title: "Members",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/members/";
              },
            },{id: "dropdown-alumni",
              title: "Alumni",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/alumni/";
              },
            },{id: "nav-research",
          title: "Research",
          description: "Our research questions, funded projects, the hpai.kr dashboard, and code.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications from Donghyun Lee AI Group. Bold indicates group members, and * indicates the corresponding author. JCR Top % is the journal&#39;s rank in its subject category in the latest Journal Citation Reports; a year in parentheses gives the edition at publication.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "News",
          description: "Talks, awards, papers, and lab events.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "University courses at HUFS, browser-graded Python practice, open KOCW lectures, and prior teaching archive.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-kosime-summer-conference-algal-bloom-mlops",
          title: 'KOSIME Summer Conference (Algal Bloom MLOps)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-07-06-talk-ktoe/";
            },},{id: "news-kaere-conference-avian-influenza-spatio-temporal-modeling",
          title: 'KAERE Conference (Avian Influenza Spatio-temporal Modeling)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-08-22-talk-kaere/";
            },},{id: "news-koti-summer-conference-labor-market-analysis-with-llm",
          title: 'KOTI Summer Conference (Labor Market Analysis with LLM)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-08-30-talk-koti/";
            },},{id: "news-building-reliable-ai-for-quantifying-uncertainty-jcp-if-9-7-jcr-6-6",
          title: 'Building Reliable AI for Quantifying Uncertainty JCP(IF=9.7, JCR 6.6%)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-09-13-paper-jcp/";
            },},{id: "news-kei-president-39-s-award-3rd-place-in-environmental-data-contest",
          title: 'KEI President&amp;#39;s Award (3rd Place) in Environmental Data Contest',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-10-21-award-kei-contest/";
            },},{id: "news-encouragement-award-at-tuk-sw-competition-hyeongseo-jeon",
          title: 'Encouragement Award at TUK SW Competition (Hyeongseo Jeon)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-11-14-award-sw-contest/";
            },},{id: "news-patent-registered-air-quality-prediction-method-using-ai",
          title: 'Patent Registered Air Quality Prediction Method Using AI',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2024-12-11-patent-air-quality/";
            },},{id: "news-kaere-conference-avian-influenza-prediction",
          title: 'KAERE Conference (Avian Influenza Prediction)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-02-06-talk-kaere/";
            },},{id: "news-alumni-visit-sangwon-chae-nonghyup-bank",
          title: 'Alumni Visit Sangwon Chae (Nonghyup Bank)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-04-02-member-visit/";
            },},{id: "news-appointed-to-the-editorial-review-board-of-journal-of-innovation-amp-knowledge",
          title: 'Appointed to the Editorial Review Board of Journal of Innovation &amp;amp; Knowledge',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-04-02-news-editor-board/";
            },},{id: "news-xai-for-algal-bloom-forecasting-published-in-jcp-if-10-top-6",
          title: 'XAI for Algal Bloom Forecasting published in JCP (IF=10, Top 6%)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-10-25-paper-jcp-xai/";
            },},{id: "news-now-recruiting-undergraduate-and-graduate-students",
          title: 'Now Recruiting Undergraduate and Graduate Students',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-11-10-recruit-open-positions/";
            },},{id: "news-sungbum-park-us-big-tech-on-agentic-ai-amp-cloud",
          title: 'Sungbum Park (US Big Tech) on Agentic AI &amp;amp; Cloud',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-11-13-sungbum-park-seminar/";
            },},{id: "news-hyun-jung-toss-place-on-the-role-of-data-analysts",
          title: 'Hyun Jung (Toss Place) on the Role of Data Analysts',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-11-14-hyun-jung-seminar/";
            },},{id: "news-ksz-conference-on-device-agentic-ai-for-spatial-jump-prediction",
          title: 'KSZ Conference (On-Device Agentic AI for Spatial Jump Prediction)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-11-21-talk-ksz/";
            },},{id: "news-2025-lab-homecoming-day",
          title: '2025 Lab Homecoming Day',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-11-27-home-comming-day/";
            },},{id: "news-welcome-new-undergraduate-researchers",
          title: 'Welcome New Undergraduate Researchers!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-12-08-welcome-new/";
            },},{id: "news-welcome-new-member-amp-recruitment-update",
          title: 'Welcome New Member &amp;amp; Recruitment Update',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025-12-23-welcome-new/";
            },},{id: "news-prof-donghyun-lee-appointed-to-itpr-editorial-board",
          title: 'Prof. Donghyun Lee Appointed to ITPR Editorial Board',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-01-05-prof-lee-itpr-editorial-board/";
            },},{id: "news-selected-for-nrf-outstanding-young-scientist-grant",
          title: 'Selected for NRF Outstanding Young Scientist Grant',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-03-25-nrf-junior-research/";
            },},{id: "news-selected-as-lead-pi-for-iitp-national-project-on-physics-ai-disaster-response",
          title: 'Selected as Lead PI for IITP National Project on Physics-AI Disaster Response',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-01-iitp-grant/";
            },},{id: "news-sangmok-lee-cj-entertainment-on-the-role-of-data-analysts-in-the-ai-era",
          title: 'Sangmok Lee (CJ Entertainment) on the Role of Data Analysts in the AI...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-05-12-sangmok-lee-seminar/";
            },},{id: "news-attending-the-2026-ieie-summer-annual-conference",
          title: 'Attending the 2026 IEIE Summer Annual Conference',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-06-27-ieie-summer-conference/";
            },},{id: "news-prof-donghyun-lee-appointed-as-vice-chair-of-kosime-special-committee",
          title: 'Prof. Donghyun Lee Appointed as Vice Chair of KOSIME Special Committee',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-07-07-prof-lee-kosime-vice-chair/";
            },},{id: "news-undergraduate-research-students-up-to-2-apply-by-july-31",
          title: 'Undergraduate Research Students (Up to 2, Apply by July 31)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-07-21-recruit-undergrad/";
            },},{id: "news-heterogeneous-transfer-learning-for-infectious-disease-forecasting-published-in-eswa-if-9-4-top-5",
          title: 'Heterogeneous Transfer Learning for Infectious Disease Forecasting published in ESWA (IF=9.4, Top 5%)...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-07-22-paper-eswa-heterogeneous-tl/";
            },},{id: "news-edge-case-based-ai-reliability-validation-published-in-scientific-reports-if-4-9-top-14-6-with-ktl",
          title: 'Edge-Case-Based AI Reliability Validation published in Scientific Reports (IF=4.9, Top 14.6%, with KTL)...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-12-paper-sr-ai-reliability-ktl/";
            },},{id: "news-welcome-new-members-amp-recruitment-update",
          title: 'Welcome New Members &amp;amp; Recruitment Update',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-08-18-welcome-new/";
            },},{id: "news-weekly-lab-meeting",
          title: 'Weekly Lab Meeting',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-02-weekly-lab-meeting/";
            },},{id: "news-outstanding-abstract-award-at-the-2026-ksz-fall-meeting",
          title: 'Outstanding Abstract Award at the 2026 KSZ Fall Meeting',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-11-award-ksz-outstanding-abstract/";
            },},{id: "news-prof-donghyun-lee-appointed-as-kepas-ai-amp-digital-committee-chair-and-k-sdgs-pre-review-committee-member",
          title: 'Prof. Donghyun Lee Appointed as KEPAS AI &amp;amp; Digital Committee Chair and K-SDGs...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-09-18-prof-lee-kepas-chair-ksdgs-reviewer/";
            },},{id: "news-llm-user-simulator-audit-accepted-at-the-neurips-2026-usersim-workshop-non-archival",
          title: 'LLM User Simulator Audit Accepted at the NeurIPS 2026 UserSim Workshop (Non-archival)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-10-23-paper-neurips-usersim-workshop/";
            },},{id: "news-hard-constrained-hybrid-chlorophyll-a-forecasting-published-in-ecological-informatics-jcr-top-4-1",
          title: 'Hard-Constrained Hybrid Chlorophyll-a Forecasting published in Ecological Informatics (JCR Top 4.1%)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-12-18-paper-ecoinf-chla-hybrid/";
            },},{id: "teachings-technology-development-research-project",
          title: 'Technology Development Research Project',
          description: "Each student turns a problem they choose into a working service and learns to explain why it works. We build with Claude Code, in class, every week.",
          section: "Teachings",handler: () => {
              window.location.href = "/teaching/tech-development-project/";
            },},{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/donghyun-lee-206124291", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=cr5hrgcAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];

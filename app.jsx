import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { createRoot } from "react-dom/client";
import confetti from "canvas-confetti";
const room = new WebsimSocket();
const CONCEPT_LIBRARY = {
  subjects: [
    "majestic lion",
    "wise owl",
    "playful dolphin",
    "elegant swan",
    "mighty dragon",
    "graceful butterfly",
    "curious cat",
    "loyal dog",
    "mystical unicorn",
    "proud peacock",
    "ancient tree",
    "blooming rose",
    "towering mountain",
    "flowing river",
    "sunset beach",
    "cozy cottage",
    "grand castle",
    "lighthouse",
    "windmill",
    "bridge",
    "vintage car",
    "sailing ship",
    "hot air balloon",
    "airplane",
    "bicycle",
    "magical wizard",
    "brave knight",
    "dancing fairy",
    "wise sage",
    "royal princess"
  ],
  styles: [
    "with intricate patterns",
    "in geometric design",
    "with flowing lines",
    "featuring mandalas",
    "with Celtic knots",
    "in Art Nouveau style",
    "with tribal patterns",
    "featuring florals",
    "with abstract elements",
    "in minimalist style",
    "with ornate details",
    "featuring spirals"
  ],
  settings: [
    "surrounded by stars",
    "in an enchanted forest",
    "beside a crystal lake",
    "on a mountain peak",
    "in a flower garden",
    "under the moon",
    "among clouds",
    "in a magical realm",
    "by the ocean waves",
    "in a mystical cave",
    "surrounded by flames",
    "in a winter wonderland"
  ],
  moods: [
    "serene and peaceful",
    "bold and powerful",
    "whimsical and playful",
    "mysterious and dark",
    "bright and cheerful",
    "elegant and refined",
    "wild and free",
    "calm and meditative"
  ]
};
function Header({ currentView, onNavigate }) {
  return /* @__PURE__ */ jsxDEV("header", { className: "header", children: /* @__PURE__ */ jsxDEV("div", { className: "header-content", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "header-logo", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "logo-icon", children: /* @__PURE__ */ jsxDEV("i", { className: "fas fa-paintbrush" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 39,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 38,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h1", { className: "header-title", children: "AI Trace Challenge" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 42,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "header-subtitle", children: "Can you trace it better?" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 45,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 41,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 37,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("nav", { className: "header-nav", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => onNavigate("gallery"),
          className: `nav-btn ${currentView === "gallery" ? "active" : ""}`,
          children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-images mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 54,
              columnNumber: 25
            }, this),
            "Gallery"
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 50,
          columnNumber: 21
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => onNavigate("create"),
          className: `nav-btn ${currentView === "create" ? "active" : ""}`,
          children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-plus mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 60,
              columnNumber: 25
            }, this),
            "Create"
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 56,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 49,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 36,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 35,
    columnNumber: 9
  }, this);
}
function LoadingSpinner({ text = "Loading..." }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "loading-spinner", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "spinner", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "spinner-ring" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 72,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "spinner-ring" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 73,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 71,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "loading-text", children: text }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 75,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 70,
    columnNumber: 9
  }, this);
}
function ImageGenerator({ onImageCreated }) {
  const [customPrompt, setCustomPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedConcept, setGeneratedConcept] = useState("");
  const [error, setError] = useState("");
  const generateRandomConcept = () => {
    const subject = CONCEPT_LIBRARY.subjects[Math.floor(Math.random() * CONCEPT_LIBRARY.subjects.length)];
    const style = CONCEPT_LIBRARY.styles[Math.floor(Math.random() * CONCEPT_LIBRARY.styles.length)];
    const setting = CONCEPT_LIBRARY.settings[Math.floor(Math.random() * CONCEPT_LIBRARY.settings.length)];
    const mood = CONCEPT_LIBRARY.moods[Math.floor(Math.random() * CONCEPT_LIBRARY.moods.length)];
    return `${subject} ${style} ${setting}, ${mood}`;
  };
  const handleGenerate = async (useCustom = false) => {
    setIsGenerating(true);
    setError("");
    try {
      let concept;
      if (useCustom && customPrompt.trim()) {
        const llmResponse = await websim.chat.completions.create({
          messages: [
            {
              role: "system",
              content: "Transform the user's input into a detailed, artistic concept suitable for a coloring book page. Make it vivid and creative while keeping it appropriate for line art. Return only the enhanced concept, no explanations."
            },
            { role: "user", content: customPrompt }
          ]
        });
        concept = llmResponse.content;
      } else {
        concept = generateRandomConcept();
      }
      setGeneratedConcept(concept);
      const finalPrompt = `Black And White Color Book Outline ${concept} Black And White Color Book Outline, simple clean lines, white background, no shading, high contrast, detailed line art`;
      const result = await websim.imageGen({
        prompt: finalPrompt,
        aspect_ratio: "1:1",
        width: 512,
        height: 512
      });
      const insertResult = await websim.database.query(`
                INSERT INTO public.drawings (prompt, image_url, user_id)
                VALUES ($1, $2, $3)
                RETURNING id
            `, [concept, result.url, websim.user.id]);
      onImageCreated({
        id: insertResult.rows[0].id,
        prompt: concept,
        image_url: result.url
      });
    } catch (err) {
      console.error("Error generating image:", err);
      setError("Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: /* @__PURE__ */ jsxDEV("div", { className: "card max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl font-bold text-center mb-2 gradient-text", children: "Create New Challenge" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 153,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-center text-gray-400 mb-8", children: "Generate an AI image for others to trace and compete" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 156,
      columnNumber: 17
    }, this),
    generatedConcept && /* @__PURE__ */ jsxDEV("div", { className: "mb-6 p-4 bg-blue-900/30 rounded-lg border border-blue-700", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "text-blue-300 text-sm mb-1", children: "Generated Concept:" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 160,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-white font-medium", children: [
        '"',
        generatedConcept,
        '"'
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 161,
        columnNumber: 25
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 159,
      columnNumber: 21
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 mb-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            value: customPrompt,
            onChange: (e) => setCustomPrompt(e.target.value),
            placeholder: "Enter your own idea (optional)",
            className: "input flex-1",
            disabled: isGenerating
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 167,
            columnNumber: 25
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => handleGenerate(true),
            disabled: isGenerating || !customPrompt.trim(),
            className: "btn btn-secondary min-w-32",
            children: isGenerating ? /* @__PURE__ */ jsxDEV(LoadingSpinner, { text: "" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 180,
              columnNumber: 45
            }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV("i", { className: "fas fa-magic mr-2" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 181,
                columnNumber: 33
              }, this),
              "Use Custom"
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 180,
              columnNumber: 74
            }, this)
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 175,
            columnNumber: 25
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 166,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "text-center", children: /* @__PURE__ */ jsxDEV("span", { className: "text-gray-400 text-sm", children: "OR" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 187,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 186,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => handleGenerate(false),
          disabled: isGenerating,
          className: "btn btn-primary w-full py-4 text-lg",
          children: isGenerating ? /* @__PURE__ */ jsxDEV(LoadingSpinner, { text: "Generating magical artwork..." }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 195,
            columnNumber: 41
          }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-dice mr-3" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 196,
              columnNumber: 29
            }, this),
            "Generate Random Challenge"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 195,
            columnNumber: 99
          }, this)
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 190,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 165,
      columnNumber: 17
    }, this),
    error && /* @__PURE__ */ jsxDEV("div", { className: "p-4 bg-red-900/30 border border-red-700 rounded-lg", children: /* @__PURE__ */ jsxDEV("p", { className: "text-red-300", children: error }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 203,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 202,
      columnNumber: 21
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 152,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 151,
    columnNumber: 9
  }, this);
}
function GalleryCard({ drawing }) {
  const [topTraces, setTopTraces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTraces, setShowTraces] = useState(false);
  useEffect(() => {
    const fetchTraces = async () => {
      try {
        const result = await websim.database.query(`
                    SELECT t.id, t.score, t.user_id, u.username, t.trace_url
                    FROM public.traces t
                    JOIN public.user u ON t.user_id = u.id
                    WHERE t.drawing_id = $1
                    ORDER BY t.score DESC
                    LIMIT 3
                `, [drawing.id]);
        setTopTraces(result.rows || []);
      } catch (error) {
        console.error("Error fetching traces:", error);
        setTopTraces([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTraces();
  }, [drawing.id]);
  return /* @__PURE__ */ jsxDEV("div", { className: "gallery-card", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-card-image", children: [
      /* @__PURE__ */ jsxDEV(
        "img",
        {
          src: drawing.image_url,
          alt: drawing.prompt,
          className: "group-hover:scale-105 transition-transform"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 242,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 247,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setShowTraces(!showTraces),
          className: "absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all",
          children: /* @__PURE__ */ jsxDEV("i", { className: `fas fa-eye${showTraces ? "-slash" : ""} text-sm` }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 252,
            columnNumber: 21
          }, this)
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 248,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 241,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "gallery-card-content", children: [
      /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-lg mb-2 line-clamp-2", title: drawing.prompt, children: drawing.prompt }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 257,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center text-sm text-gray-400 mb-4", children: [
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: `https://images.websim.com/avatar/${drawing.username || "user"}`,
            className: "w-5 h-5 rounded-full mr-2",
            alt: drawing.username || "user"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 261,
            columnNumber: 21
          },
          this
        ),
        "by ",
        drawing.username || "Anonymous"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 260,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxDEV("h4", { className: "font-semibold text-purple-300", children: "\u{1F3C6} Leaderboard" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 271,
            columnNumber: 25
          }, this),
          topTraces && topTraces.length > 0 && /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-gray-400", children: [
            topTraces.length,
            " competitor",
            topTraces.length !== 1 ? "s" : ""
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 273,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 270,
          columnNumber: 21
        }, this),
        loading ? /* @__PURE__ */ jsxDEV("div", { className: "animate-pulse space-y-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "h-4 bg-gray-700 rounded w-3/4" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 279,
            columnNumber: 29
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "h-4 bg-gray-700 rounded w-1/2" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 280,
            columnNumber: 29
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 278,
          columnNumber: 25
        }, this) : topTraces && topTraces.length > 0 ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: topTraces.map((trace, index) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between p-2 bg-gray-800/50 rounded", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center", children: [
            index === 0 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-trophy text-yellow-400 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 287,
              columnNumber: 57
            }, this),
            index === 1 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-medal text-gray-300 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 288,
              columnNumber: 57
            }, this),
            index === 2 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-award text-amber-600 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 289,
              columnNumber: 57
            }, this),
            /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: `https://images.websim.com/avatar/${trace.username}`,
                className: "w-4 h-4 rounded-full mr-2",
                alt: trace.username
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 290,
                columnNumber: 41
              },
              this
            ),
            /* @__PURE__ */ jsxDEV("span", { className: "text-sm", children: trace.username }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 295,
              columnNumber: 41
            }, this)
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 286,
            columnNumber: 37
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-purple-400", children: [
            trace.score.toFixed(1),
            "%"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 297,
            columnNumber: 37
          }, this)
        ] }, trace.id, true, {
          fileName: "<stdin>",
          lineNumber: 285,
          columnNumber: 33
        }, this)) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 283,
          columnNumber: 25
        }, this) : /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-gray-500 italic", children: "No traces yet. Be the first!" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 302,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 269,
        columnNumber: 17
      }, this),
      showTraces && topTraces && topTraces.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "mb-4 grid grid-cols-3 gap-2", children: topTraces.slice(0, 3).map((trace, index) => /* @__PURE__ */ jsxDEV("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: trace.trace_url,
            className: "w-full h-16 object-cover rounded border-2 border-gray-600 bg-gray-800",
            alt: `Trace by ${trace.username}`
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 310,
            columnNumber: 33
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-gray-400 mt-1", children: [
          trace.score.toFixed(1),
          "%"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 315,
          columnNumber: 33
        }, this)
      ] }, trace.id, true, {
        fileName: "<stdin>",
        lineNumber: 309,
        columnNumber: 29
      }, this)) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 307,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV(
        "a",
        {
          href: `?mode=trace&drawingId=${drawing.id}`,
          className: "btn btn-primary w-full",
          children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-paintbrush mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 325,
              columnNumber: 21
            }, this),
            "Trace This Challenge!"
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 321,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 256,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 240,
    columnNumber: 9
  }, this);
}
function Gallery() {
  const [drawings, setDrawings] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchDrawings = async () => {
      try {
        const result = await websim.database.query(`
                    SELECT d.id, d.prompt, d.image_url, d.created_at, u.username
                    FROM public.drawings d
                    JOIN public.user u ON d.user_id = u.id
                    ORDER BY d.created_at DESC
                `);
        setDrawings(result.rows || []);
      } catch (error) {
        console.error("Error fetching drawings:", error);
        setDrawings([]);
      } finally {
        setLoading(false);
      }
    };
    fetchDrawings();
  }, []);
  if (loading) return /* @__PURE__ */ jsxDEV(LoadingSpinner, { text: "Loading gallery..." }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 357,
    columnNumber: 25
  }, this);
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-8", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl font-bold mb-2 gradient-text", children: "Challenge Gallery" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 362,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400", children: "Choose any image to test your tracing skills" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 365,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 361,
      columnNumber: 13
    }, this),
    !drawings || drawings.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-center py-16", children: [
      /* @__PURE__ */ jsxDEV("i", { className: "fas fa-images text-6xl text-gray-600 mb-4" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 370,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-xl text-gray-400", children: "No challenges yet!" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 371,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-500", children: "Create the first one to get started." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 372,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 369,
      columnNumber: 17
    }, this) : /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: drawings.map((drawing) => /* @__PURE__ */ jsxDEV(GalleryCard, { drawing }, drawing.id, false, {
      fileName: "<stdin>",
      lineNumber: 377,
      columnNumber: 25
    }, this)) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 375,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 360,
    columnNumber: 9
  }, this);
}
function TracingInterface({ drawingId, onComplete }) {
  const [drawing, setDrawing] = useState(null);
  const [loading, setLoading] = useState(true);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [strokeHistory, setStrokeHistory] = useState([]);
  const [currentStroke, setCurrentStroke] = useState([]);
  useEffect(() => {
    if (drawing && drawing.length > 0 && overlayRef.current) {
      const canvas = overlayRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = drawing[0].image_url;
    }
  }, [drawing]);
  useEffect(() => {
    const fetchDrawing = async () => {
      try {
        const result = await websim.database.query(`
                    SELECT * FROM public.drawings WHERE id = $1
                `, [drawingId]);
        setDrawing(result.rows[0]);
      } catch (error) {
        console.error("Error fetching drawing:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDrawing();
  }, [drawingId]);
  const getCanvasPosition = (canvas, event) => {
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches ? event.touches[0] : event;
    return {
      x: (touch.clientX - rect.left) / rect.width * canvas.width,
      y: (touch.clientY - rect.top) / rect.height * canvas.height
    };
  };
  const startDrawing = useCallback((e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    const pos = getCanvasPosition(canvas, e);
    setIsDrawing(true);
    setCurrentStroke([pos]);
  }, []);
  const draw = useCallback((e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pos = getCanvasPosition(canvas, e);
    setCurrentStroke((prev) => {
      const newStroke = [...prev, pos];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokeHistory.forEach((stroke) => {
        if (stroke.length > 1) {
          ctx.beginPath();
          ctx.moveTo(stroke[0].x, stroke[0].y);
          stroke.forEach((point) => ctx.lineTo(point.x, point.y));
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 4;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.stroke();
        }
      });
      if (newStroke.length > 1) {
        ctx.beginPath();
        ctx.moveTo(newStroke[0].x, newStroke[0].y);
        newStroke.forEach((point) => ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
      return newStroke;
    });
  }, [isDrawing, strokeHistory]);
  const stopDrawing = useCallback(() => {
    if (isDrawing && currentStroke.length > 0) {
      setStrokeHistory((prev) => [...prev, currentStroke]);
      setCurrentStroke([]);
    }
    setIsDrawing(false);
  }, [isDrawing, currentStroke]);
  const undoStroke = () => {
    if (strokeHistory.length === 0) return;
    const newHistory = strokeHistory.slice(0, -1);
    setStrokeHistory(newHistory);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    newHistory.forEach((stroke) => {
      if (stroke.length > 1) {
        ctx.beginPath();
        ctx.moveTo(stroke[0].x, stroke[0].y);
        stroke.forEach((point) => ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    });
  };
  const clearCanvas = () => {
    setStrokeHistory([]);
    setCurrentStroke([]);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  const calculateAccuracy = () => {
    const originalCtx = overlayRef.current.getContext("2d", { willReadFrequently: true });
    const tracingCtx = canvasRef.current.getContext("2d", { willReadFrequently: true });
    const originalData = originalCtx.getImageData(0, 0, 512, 512).data;
    const tracingData = tracingCtx.getImageData(0, 0, 512, 512).data;
    let matchedPixels = 0;
    let totalOriginalPixels = 0;
    for (let i = 0; i < originalData.length; i += 4) {
      const originalAlpha = originalData[i + 3];
      const originalGray = (originalData[i] + originalData[i + 1] + originalData[i + 2]) / 3;
      const isOriginalLine = originalGray < 128 && originalAlpha > 128;
      const tracingAlpha = tracingData[i + 3];
      const hasTracing = tracingAlpha > 128;
      if (isOriginalLine) {
        totalOriginalPixels++;
        if (hasTracing) {
          matchedPixels++;
        }
      }
    }
    return totalOriginalPixels > 0 ? matchedPixels / totalOriginalPixels * 100 : 0;
  };
  const submitTrace = async () => {
    setIsSubmitting(true);
    try {
      const accuracy = calculateAccuracy();
      const canvas = canvasRef.current;
      const blob = await new Promise((resolve) => canvas.toBlob(resolve));
      const traceUrl = await websim.upload(blob);
      await websim.database.query(`
                INSERT INTO public.traces (drawing_id, trace_url, score, user_id)
                VALUES ($1, $2, $3, $4)
            `, [drawingId, traceUrl, accuracy, websim.user.id]);
      confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 }
      });
      onComplete({
        score: accuracy,
        traceUrl,
        originalUrl: drawing.image_url,
        prompt: drawing.prompt
      });
    } catch (error) {
      console.error("Error submitting trace:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (loading) return /* @__PURE__ */ jsxDEV(LoadingSpinner, { text: "Loading challenge..." }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 593,
    columnNumber: 25
  }, this);
  if (!drawing) return /* @__PURE__ */ jsxDEV("div", { className: "text-center py-16", children: /* @__PURE__ */ jsxDEV("p", { className: "text-xl text-red-400", children: "Challenge not found" }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 596,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 595,
    columnNumber: 9
  }, this);
  return /* @__PURE__ */ jsxDEV("div", { className: "container", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-6", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl font-bold mb-2", children: "Trace Challenge" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 603,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-lg text-gray-300 max-w-2xl mx-auto", children: [
        '"',
        drawing.prompt,
        '"'
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 604,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-gray-400 mt-2", children: "Trace over the white lines as accurately as possible" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 605,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 602,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center mb-6", children: /* @__PURE__ */ jsxDEV("div", { className: "tracing-container", children: [
      /* @__PURE__ */ jsxDEV("canvas", { ref: overlayRef, width: "512", height: "512", className: "overlay-canvas" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 610,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV(
        "canvas",
        {
          ref: canvasRef,
          width: "512",
          height: "512",
          className: "tracing-canvas",
          onMouseDown: startDrawing,
          onMouseMove: draw,
          onMouseUp: stopDrawing,
          onMouseLeave: stopDrawing,
          onTouchStart: startDrawing,
          onTouchMove: draw,
          onTouchEnd: stopDrawing
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 611,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 609,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 608,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center space-x-4", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: undoStroke,
          disabled: strokeHistory.length === 0,
          className: "btn btn-secondary",
          children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-undo mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 633,
              columnNumber: 21
            }, this),
            "Undo"
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 628,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("button", { onClick: clearCanvas, className: "btn btn-secondary", children: [
        /* @__PURE__ */ jsxDEV("i", { className: "fas fa-trash mr-2" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 636,
          columnNumber: 21
        }, this),
        "Clear"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 635,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: submitTrace,
          disabled: isSubmitting || strokeHistory.length === 0,
          className: "btn btn-primary px-8",
          children: isSubmitting ? /* @__PURE__ */ jsxDEV(LoadingSpinner, { text: "" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 643,
            columnNumber: 37
          }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-check mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 644,
              columnNumber: 25
            }, this),
            "Submit & Score"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 643,
            columnNumber: 66
          }, this)
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 638,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 627,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 601,
    columnNumber: 9
  }, this);
}
function ResultsScreen({ result, onBack }) {
  const getScoreColor = (score) => {
    if (score >= 90) return "text-green-400";
    if (score >= 70) return "text-yellow-400";
    if (score >= 50) return "text-orange-400";
    return "text-red-400";
  };
  const getScoreMessage = (score) => {
    if (score >= 95) return "Perfect! You're a tracing master! \u{1F3C6}";
    if (score >= 85) return "Excellent work! Almost perfect! \u2B50";
    if (score >= 70) return "Great job! Very impressive! \u{1F44F}";
    if (score >= 50) return "Good effort! Keep practicing! \u{1F4AA}";
    return "Nice try! Practice makes perfect! \u{1F3AF}";
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto p-6 text-center", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl", children: [
    /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-violet-400 bg-clip-text text-transparent", children: "Challenge Complete!" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 671,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: `text-6xl font-bold mb-2 ${getScoreColor(result.score)}`, children: [
      result.score.toFixed(1),
      "%"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 675,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-xl text-gray-300 mb-6", children: getScoreMessage(result.score) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 678,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-8 mb-8", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-semibold mb-3 text-purple-300", children: "Original" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 682,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: result.originalUrl,
            className: "w-full max-w-xs mx-auto rounded-lg border-2 border-gray-600 bg-white",
            alt: "Original"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 683,
            columnNumber: 25
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 681,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-semibold mb-3 text-pink-300", children: "Your Trace" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 690,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV(
          "img",
          {
            src: result.traceUrl,
            className: "w-full max-w-xs mx-auto rounded-lg border-2 border-gray-600 bg-gray-800",
            alt: "Your trace"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 691,
            columnNumber: 25
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 689,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 680,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center space-x-4", children: [
      /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "btn btn-primary px-8", children: [
        /* @__PURE__ */ jsxDEV("i", { className: "fas fa-arrow-left mr-2" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 701,
          columnNumber: 25
        }, this),
        "Back to Gallery"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 700,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => window.location.reload(),
          className: "btn btn-secondary px-8",
          children: [
            /* @__PURE__ */ jsxDEV("i", { className: "fas fa-redo mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 707,
              columnNumber: 25
            }, this),
            "Try Again"
          ]
        },
        void 0,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 703,
          columnNumber: 21
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 699,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 670,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 669,
    columnNumber: 9
  }, this);
}
function App() {
  const [currentView, setCurrentView] = useState("gallery");
  const [tracingDrawingId, setTracingDrawingId] = useState(null);
  const [traceResult, setTraceResult] = useState(null);
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get("mode");
    const drawingId = urlParams.get("drawingId");
    if (mode === "trace" && drawingId) {
      setCurrentView("trace");
      setTracingDrawingId(drawingId);
    }
  }, []);
  const navigateToView = (view) => {
    setCurrentView(view);
    setTraceResult(null);
    const url = new URL(window.location);
    url.search = "";
    window.history.pushState({}, "", url);
  };
  const handleImageCreated = (drawing) => {
    setCurrentView("gallery");
  };
  const handleTraceComplete = (result) => {
    setTraceResult(result);
  };
  const handleBackToGallery = () => {
    setCurrentView("gallery");
    setTracingDrawingId(null);
    setTraceResult(null);
    const url = new URL(window.location);
    url.search = "";
    window.history.pushState({}, "", url);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "gradient-bg min-h-screen", children: [
    /* @__PURE__ */ jsxDEV(Header, { currentView, onNavigate: navigateToView }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 758,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("main", { className: "py-8", children: traceResult ? /* @__PURE__ */ jsxDEV(ResultsScreen, { result: traceResult, onBack: handleBackToGallery }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 762,
      columnNumber: 21
    }, this) : currentView === "create" ? /* @__PURE__ */ jsxDEV(ImageGenerator, { onImageCreated: handleImageCreated }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 764,
      columnNumber: 21
    }, this) : currentView === "trace" && tracingDrawingId ? /* @__PURE__ */ jsxDEV(
      TracingInterface,
      {
        drawingId: tracingDrawingId,
        onComplete: handleTraceComplete
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 766,
        columnNumber: 21
      },
      this
    ) : /* @__PURE__ */ jsxDEV(Gallery, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 771,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 760,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 757,
    columnNumber: 9
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 779,
  columnNumber: 13
}));

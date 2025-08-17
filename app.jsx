import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket, useQuery } from "@websim/use-query";
import confetti from "canvas-confetti";
const room = new WebsimSocket();
function Header({ onBack }) {
  return /* @__PURE__ */ jsxDEV("header", { className: "p-4 bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 flex items-center justify-between sticky top-0 z-50", children: [
    /* @__PURE__ */ jsxDEV("h1", { className: "text-2xl font-bold text-indigo-400 tracking-wider", children: [
      /* @__PURE__ */ jsxDEV("i", { className: "fas fa-pencil-ruler mr-2" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 14,
        columnNumber: 17
      }, this),
      "AI Trace Challenge"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 13,
      columnNumber: 13
    }, this),
    onBack && /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "btn btn-secondary", children: [
      /* @__PURE__ */ jsxDEV("i", { className: "fas fa-arrow-left mr-2" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 17,
        columnNumber: 79
      }, this),
      " Back to Gallery"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 17,
      columnNumber: 24
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 12,
    columnNumber: 9
  }, this);
}
function Loader({ text = "Loading..." }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center p-8 text-center", children: [
    /* @__PURE__ */ jsxDEV("i", { className: "fas fa-spinner spinner text-4xl text-indigo-400 mb-4" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 25,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-lg", children: text }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 26,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 24,
    columnNumber: 9
  }, this);
}
function ImageGenerator({ onImageCreated }) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  useEffect(() => {
    websim.getCurrentUser().then(setCurrentUser);
  }, []);
  const generateImage = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setError("");
    try {
      const llmResponse = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `Generate a short, creative, SFW concept for a coloring book page based on the user's input. The concept should be suitable for a line drawing. Examples: 'a majestic lion with a starry mane', 'a whimsical castle floating in the clouds', 'an intricate mandala of geometric flowers'.`
          },
          { role: "user", content: prompt }
        ]
      });
      const concept = llmResponse.content;
      const finalPrompt = `Black And White Color Book Outline, ${concept}, simple, clean lines, white background, no shading, Black And White Color Book Outline`;
      const result = await websim.imageGen({ prompt: finalPrompt, aspect_ratio: "1:1", width: 512, height: 512 });
      const newDrawing = await room.collection("drawings").create({
        prompt: concept,
        image_url: result.url
      });
      onImageCreated(newDrawing.id);
    } catch (err) {
      console.error("Error generating image:", err);
      setError("Failed to generate image. Please try a different prompt.");
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "card p-6 mb-8 max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-semibold mb-4 text-center", children: "Create a New Tracing Challenge" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 79,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-center text-gray-400 mb-4", children: [
      "I can trace ",
      /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-indigo-300", children: prompt || "..." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 80,
        columnNumber: 71
      }, this),
      ", can you?!"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 80,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "text",
          value: prompt,
          onChange: (e) => setPrompt(e.target.value),
          placeholder: "Enter an idea (e.g., 'a robot dragon')",
          className: "flex-grow bg-gray-700 border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none",
          disabled: isLoading
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 82,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("button", { onClick: generateImage, disabled: isLoading || !prompt.trim(), className: "btn btn-primary", children: isLoading ? /* @__PURE__ */ jsxDEV("i", { className: "fas fa-spinner spinner" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 91,
        columnNumber: 34
      }, this) : "Generate" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 90,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 81,
      columnNumber: 13
    }, this),
    error && /* @__PURE__ */ jsxDEV("p", { className: "text-red-500 mt-2 text-center", children: error }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 94,
      columnNumber: 23
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 78,
    columnNumber: 9
  }, this);
}
function GalleryItem({ drawing }) {
  const { data: traces, loading } = useQuery(room.query(`
        SELECT t.id, t.score, t.user_id, u.username 
        FROM public.traces t
        JOIN public.user u ON t.user_id = u.id
        WHERE t.drawing_id = $1
        ORDER BY t.score DESC
        LIMIT 3
    `, [drawing.id]));
  return /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
    /* @__PURE__ */ jsxDEV("img", { src: drawing.image_url, alt: drawing.prompt, className: "w-full h-auto aspect-square object-cover bg-white" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 111,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "font-semibold truncate", title: drawing.prompt, children: drawing.prompt }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 113,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-gray-400 mb-4", children: [
        "By ",
        drawing.username
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 114,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "mb-4", children: [
        /* @__PURE__ */ jsxDEV("h4", { className: "font-bold text-sm mb-1 text-gray-300", children: "Top Tracers:" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 117,
          columnNumber: 21
        }, this),
        loading && /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-gray-500", children: "Loading scores..." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 118,
          columnNumber: 33
        }, this),
        traces && traces.length > 0 ? /* @__PURE__ */ jsxDEV("ul", { className: "space-y-1", children: traces.map((trace, index) => /* @__PURE__ */ jsxDEV("li", { className: "flex justify-between items-center text-sm", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "flex items-center", children: [
            index === 0 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-trophy text-yellow-400 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 124,
              columnNumber: 57
            }, this),
            index === 1 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-trophy text-gray-300 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 125,
              columnNumber: 57
            }, this),
            index === 2 && /* @__PURE__ */ jsxDEV("i", { className: "fas fa-trophy text-yellow-600 mr-2" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 126,
              columnNumber: 57
            }, this),
            trace.username
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 123,
            columnNumber: 37
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-indigo-400", children: [
            trace.score.toFixed(2),
            "%"
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 129,
            columnNumber: 37
          }, this)
        ] }, trace.id, true, {
          fileName: "<stdin>",
          lineNumber: 122,
          columnNumber: 33
        }, this)) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 120,
          columnNumber: 25
        }, this) : !loading && /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-gray-500", children: "No traces yet. Be the first!" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 134,
          columnNumber: 36
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 116,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("a", { href: `?drawingId=${drawing.id}`, className: "btn btn-primary w-full", children: "Trace This!" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 138,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 112,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 110,
    columnNumber: 9
  }, this);
}
function Gallery() {
  const { data: drawings, loading } = useQuery(room.query(`
        SELECT d.id, d.prompt, d.image_url, d.created_at, u.username
        FROM public.drawings d
        JOIN public.user u ON d.user_id = u.id
        ORDER BY d.created_at DESC
    `));
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full max-w-7xl mx-auto px-4", children: [
    loading && /* @__PURE__ */ jsxDEV(Loader, { text: "Loading gallery..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 156,
      columnNumber: 25
    }, this),
    !loading && (!drawings || drawings.length === 0) && /* @__PURE__ */ jsxDEV("p", { className: "text-center text-gray-400", children: "No drawings yet. Generate one to start!" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 157,
      columnNumber: 66
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6", children: drawings && drawings.map((d) => /* @__PURE__ */ jsxDEV(GalleryItem, { drawing: d }, d.id, false, {
      fileName: "<stdin>",
      lineNumber: 159,
      columnNumber: 48
    }, this)) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 158,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 155,
    columnNumber: 9
  }, this);
}
function Tracer({ drawingId, onBack }) {
  const { data: drawing, loading } = useQuery(room.collection("drawings").filter({ id: drawingId }));
  const originalCanvasRef = useRef(null);
  const drawingCanvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (drawing && drawing.length > 0 && originalCanvasRef.current) {
      const canvas = originalCanvasRef.current;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.onerror = (e) => {
        console.error("Failed to load image:", drawing[0].image_url, e);
      };
      img.src = `https://corsproxy.io/?${encodeURIComponent(drawing[0].image_url)}`;
    }
  }, [drawing]);
  const getCanvasPos = (canvas, event) => {
    const rect = canvas.getBoundingClientRect();
    const touch = event.touches ? event.touches[0] : event;
    return {
      x: (touch.clientX - rect.left) / rect.width * canvas.width,
      y: (touch.clientY - rect.top) / rect.height * canvas.height
    };
  };
  const startDrawing = useCallback((e) => {
    e.preventDefault();
    const pos = getCanvasPos(drawingCanvasRef.current, e);
    setLastPos(pos);
    setIsDrawing(true);
  }, []);
  const draw = useCallback((e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = drawingCanvasRef.current;
    const ctx = canvas.getContext("2d");
    const currentPos = getCanvasPos(canvas, e);
    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(currentPos.x, currentPos.y);
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    setLastPos(currentPos);
  }, [isDrawing, lastPos]);
  const stopDrawing = useCallback(() => {
    setIsDrawing(false);
  }, []);
  const clearCanvas = () => {
    const canvas = drawingCanvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  const calculateScore = () => {
    const originalCtx = originalCanvasRef.current.getContext("2d", { willReadFrequently: true });
    const drawingCtx = drawingCanvasRef.current.getContext("2d", { willReadFrequently: true });
    const width = 512;
    const height = 512;
    const originalData = originalCtx.getImageData(0, 0, width, height).data;
    const drawingData = drawingCtx.getImageData(0, 0, width, height).data;
    let score = 0;
    let totalBlackPixels = 0;
    let totalDrawnOnBlack = 0;
    for (let i = 0; i < originalData.length; i += 4) {
      const isOriginalBlack = originalData[i] < 128;
      const isDrawingPresent = drawingData[i + 3] > 0;
      if (isOriginalBlack) {
        totalBlackPixels++;
        if (isDrawingPresent) {
          totalDrawnOnBlack++;
        }
      }
    }
    return totalBlackPixels > 0 ? totalDrawnOnBlack / totalBlackPixels * 100 : 100;
  };
  const handleSubmit = async () => {
    setIsSubmitting(true);
    const score = calculateScore();
    const traceUrl = await websim.upload(drawingCanvasRef.current);
    await room.collection("traces").create({
      drawing_id: drawingId,
      trace_url: traceUrl,
      score
    });
    setResult({ score, traceUrl });
    confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    setIsSubmitting(false);
  };
  if (loading) return /* @__PURE__ */ jsxDEV("div", { className: "p-8", children: /* @__PURE__ */ jsxDEV(Loader, { text: "Loading drawing..." }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 288,
    columnNumber: 46
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 288,
    columnNumber: 25
  }, this);
  if (!drawing || drawing.length === 0) return /* @__PURE__ */ jsxDEV("div", { className: "p-8 text-center", children: [
    "Drawing not found. ",
    /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "text-indigo-400 underline", children: "Go back" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 289,
      columnNumber: 102
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 289,
    columnNumber: 50
  }, this);
  if (result) {
    return /* @__PURE__ */ jsxDEV("div", { className: "p-8 flex flex-col items-center text-center", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl font-bold mb-4", children: "Challenge Complete!" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 294,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-5xl font-bold text-indigo-400 mb-2", children: [
        result.score.toFixed(2),
        "%"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 295,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-xl text-gray-300 mb-6", children: "Accuracy Score" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 296,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4 mb-8", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxDEV("img", { src: drawing[0].image_url, className: "w-64 h-64 object-cover rounded-lg border-2 border-gray-600 bg-white", alt: "Original" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 299,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "mt-2 font-semibold", children: "Original" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 300,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 298,
          columnNumber: 22
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxDEV("img", { src: result.traceUrl, className: "w-64 h-64 object-cover rounded-lg border-2 border-gray-600 bg-gray-800", alt: "Your Trace" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 303,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "mt-2 font-semibold", children: "Your Trace" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 304,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 302,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 297,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("button", { onClick: onBack, className: "btn btn-primary", children: "Back to Gallery" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 307,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 293,
      columnNumber: 13
    }, this);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center p-4 md:p-8", children: [
    /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl font-bold mb-2", children: "Trace This!" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 314,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400 mb-4 max-w-lg text-center", children: [
      '"',
      drawing[0].prompt,
      '"'
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 315,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "tracer-canvas-container shadow-2xl rounded-lg overflow-hidden border-2 border-indigo-500", children: [
      /* @__PURE__ */ jsxDEV("canvas", { ref: originalCanvasRef, width: "512", height: "512", className: "original-image-canvas bg-white" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 317,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        "canvas",
        {
          ref: drawingCanvasRef,
          width: "512",
          height: "512",
          className: "drawing-canvas",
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
          lineNumber: 318,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 316,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "mt-4 flex gap-4", children: [
      /* @__PURE__ */ jsxDEV("button", { onClick: clearCanvas, className: "btn btn-secondary", disabled: isSubmitting, children: [
        /* @__PURE__ */ jsxDEV("i", { className: "fas fa-eraser mr-2" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 333,
          columnNumber: 101
        }, this),
        " Clear"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 333,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("button", { onClick: handleSubmit, className: "btn btn-primary", disabled: isSubmitting, children: isSubmitting ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("i", { className: "fas fa-spinner spinner mr-2" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 335,
          columnNumber: 39
        }, this),
        " Submitting..."
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 335,
        columnNumber: 37
      }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("i", { className: "fas fa-check mr-2" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 335,
          columnNumber: 108
        }, this),
        " Finish & Score"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 335,
        columnNumber: 106
      }, this) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 334,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 332,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 313,
    columnNumber: 9
  }, this);
}
function App() {
  const [currentDrawingId, setCurrentDrawingId] = useState(null);
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const drawingId = urlParams.get("drawingId");
    if (drawingId) {
      setCurrentDrawingId(drawingId);
    }
  }, []);
  const navigateToDrawing = (drawingId) => {
    const url = new URL(window.location);
    url.searchParams.set("drawingId", drawingId);
    window.history.pushState({}, "", url);
    setCurrentDrawingId(drawingId);
  };
  const navigateToGallery = () => {
    const url = new URL(window.location);
    url.searchParams.delete("drawingId");
    window.history.pushState({}, "", url);
    setCurrentDrawingId(null);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "min-h-screen flex flex-col", children: [
    /* @__PURE__ */ jsxDEV(Header, { onBack: currentDrawingId ? navigateToGallery : null }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 369,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("main", { className: "flex-grow py-8", children: currentDrawingId ? /* @__PURE__ */ jsxDEV(Tracer, { drawingId: currentDrawingId, onBack: navigateToGallery }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 372,
      columnNumber: 21
    }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV(ImageGenerator, { onImageCreated: navigateToDrawing }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 375,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ jsxDEV(Gallery, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 376,
        columnNumber: 25
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 374,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 370,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 368,
    columnNumber: 9
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 385,
  columnNumber: 13
}));

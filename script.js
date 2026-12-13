/* ============================================================
   PORTFOLIO â€” JavaScript
   Work: filtros e footer
   Atemporal: Turn.js inicializado no HTML
   Bend Over: aviso, vÃ­deo e Turn.js
   Textos: controlo de quebras de linha
   Luna: Turn.js e vÃ­deo
   ============================================================ */

   const filters = document.querySelectorAll(".filter");
   const projectsContainer = document.querySelector(".projects");
   const workContent = document.querySelector(".work-content");
   
   function updateWorkFooter() {
     // Esta funÃ§Ã£o existe apenas na pÃ¡gina Work.
     if (!projectsContainer || !workContent) return;
   
     const visibleProjects = Array.from(
       projectsContainer.querySelectorAll(".project")
     ).filter(project => window.getComputedStyle(project).display !== "none");
   
     if (visibleProjects.length === 0) {
       workContent.style.height = "";
       return;
     }
   
     // Usa a posiÃ§Ã£o inferior real da Ãºltima linha da grelha.
     const gridBottom = Math.max(...visibleProjects.map(project =>
       project.getBoundingClientRect().bottom
     ));
     const contentTop = workContent.getBoundingClientRect().top;
   
     // EspaÃ§o uniforme para All, Design e Illustration.
     workContent.style.height = `${Math.ceil(gridBottom - contentTop + 88)}px`;
   }
   
      /* Filtros */
      
      filters.forEach(filter => {
      
          filter.addEventListener("click", () => {
      
              filters.forEach(item => {
                  item.classList.remove("active");
              });
      
              filter.classList.add("active");
      
              const selectedCategory = filter.dataset.filter;
      
              const projects = document.querySelectorAll(".project");
      
              projects.forEach(project => {
      
                  const category = project.dataset.category;
      
                  if (
                      selectedCategory === "all" ||
                      category === selectedCategory
                  ) {
                      project.style.display = "";
                  } else {
                      project.style.display = "none";
                  }
              });
      
              /*
                  Espera a grid reorganizar-se
                  antes de recalcular a altura da pÃ¡gina.
              */
              requestAnimationFrame(updateWorkFooter);
          });
      });
      
      
      /* Calcula a altura inicial */
      
      window.addEventListener("load", updateWorkFooter);
      
      
      /* Recalcula se a janela mudar de tamanho */
      
      window.addEventListener("resize", updateWorkFooter);
      
      
      /* ==========================================
         BEND OVER â€” COMEÃ‡A AQUI
         ========================================== */
      
         (function () {
          "use strict";
        
          function initBendOver() {
        
            const page = document.querySelector("body.bendover-page");
            if (!page) return;
        
            /* AVISO DE IDADE */
        
            const yes = document.getElementById("bo-yes");
            const no = document.getElementById("bo-no");
            const video = document.querySelector(".bo-video");
        
            function playVideo() {
              if (!video) return;
        
              video.muted = true;
              video.loop = true;
              video.autoplay = true;
              video.controls = false;
        
              const promise = video.play();
        
              if (promise && typeof promise.catch === "function") {
                promise.catch(function () {
                  // O navegador poderÃ¡ bloquear o autoplay.
                });
              }
            }
        
            if (yes) {
              yes.addEventListener("click", function () {
                page.classList.remove("age-locked");
                document.documentElement.style.overflow = "";
                document.body.style.overflow = "";
        
                // Tenta iniciar tambÃ©m apÃ³s a interaÃ§Ã£o do utilizador.
                playVideo();
              });
            }
        
            if (no) {
              no.addEventListener("click", function () {
                window.location.href = "work.html";
              });
            }
        
            if (video) {
              video.removeAttribute("controls");
              video.addEventListener("loadeddata", playVideo);
        
              document.addEventListener("visibilitychange", function () {
                if (!document.hidden) {
                  playVideo();
                }
              });
        
              playVideo();
            }
        
            /* FLIPBOOK */
        
            const bookElement = document.getElementById(
              "bendover-flipbook"
            );
        
            if (!bookElement) return;
        
            if (
              !window.jQuery ||
              typeof window.jQuery.fn.turn !== "function"
            ) {
              console.error("Bend Over: Turn.js nÃ£o estÃ¡ disponÃ­vel.");
              return;
            }
        
            const $book = window.jQuery(bookElement);
        
            const section = bookElement.closest(".bo-book-section");
            const previous = section.querySelector(".bo-prev");
            const next = section.querySelector(".bo-next");
        
            const images = Array.from(
              bookElement.querySelectorAll("img")
            );
        
            // Usa uma pÃ¡gina interior para calcular a proporÃ§Ã£o.
            const referenceImage = images[1] || images[0];
        
            const originalPageRatio = 503 / 354;
        
            let pageRatio = originalPageRatio;
            let resizeFrame = null;
        
            function measureBook() {
              const availableWidth = section.clientWidth;
        
              const width = Math.min(708, availableWidth);
        
              // O livro tem duas pÃ¡ginas lado a lado.
              const pageWidth = width / 2;
        
              // MantÃ©m a proporÃ§Ã£o natural da imagem.
              const height = Math.round(pageWidth * pageRatio);
        
              return {
                width: Math.round(width),
                height: height
              };
            }
        
            function updateBookSize() {
              const size = measureBook();
        
              section.style.setProperty(
                "--bo-book-height",
                size.height + "px"
              );
        
              return size;
            }
        
            function navigate(direction) {
              if (page.classList.contains("age-locked")) {
                return;
              }
        
              $book.turn(direction);
            }
        
            function initializeTurn() {
        
              if (referenceImage && referenceImage.naturalWidth > 0) {
                pageRatio =
                  referenceImage.naturalHeight /
                  referenceImage.naturalWidth;
              }
        
              const size = updateBookSize();
        
              $book.turn({
                width: size.width,
                height: size.height,
                display: "double",
                duration: 1000,
                gradients: true,
                acceleration: false,
                elevation: 50,
                autoCenter: false
              });
        
              bookElement.style.visibility = "visible";
        
              /* SETAS */
        
              if (previous) {
                previous.addEventListener("click", function () {
                  navigate("previous");
                });
              }
        
              if (next) {
                next.addEventListener("click", function () {
                  navigate("next");
                });
              }
        
              /* TECLADO */
        
              document.addEventListener("keydown", function (event) {
        
                if (page.classList.contains("age-locked")) return;
        
                if (
                  event.altKey ||
                  event.ctrlKey ||
                  event.metaKey ||
                  event.target.closest(
                    "input, textarea, select"
                  ) ||
                  event.target.isContentEditable
                ) {
                  return;
                }
        
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  navigate("previous");
                }
        
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  navigate("next");
                }
              });
        
              /* RESPONSIVE */
        
              window.addEventListener("resize", function () {
        
                if (resizeFrame !== null) {
                  cancelAnimationFrame(resizeFrame);
                }
        
                resizeFrame = requestAnimationFrame(function () {
                  const newSize = updateBookSize();
        
                  $book.turn(
                    "size",
                    newSize.width,
                    newSize.height
                  );
        
                  resizeFrame = null;
                });
              });
            }
        
            /* Espera pelas dimensÃµes reais da imagem */
        
            if (!referenceImage) {
              return;
            }
        
            if (referenceImage.complete) {
              initializeTurn();
            } else {
              referenceImage.addEventListener(
                "load",
                initializeTurn,
                { once: true }
              );
        
              referenceImage.addEventListener(
                "error",
                initializeTurn,
                { once: true }
              );
            }
          }
        
          if (document.readyState === "loading") {
            document.addEventListener(
              "DOMContentLoaded",
              initBendOver
            );
          } else {
            initBendOver();
          }
        
        })();
        
        /* ==========================================
           BEND OVER â€” TERMINA AQUI
           ========================================== */
      
      
      /* ==========================================
         PROJECT TEXT â€” ALL SCREEN SIZES
         Atemporal + Bend Over
         ========================================== */
      
      (function () {
          "use strict";
        
          function fixProjectText() {
        
            const paragraphs = document.querySelectorAll(
              ".project-page .project-description p"
            );
        
            if (!paragraphs.length) return;
        
            paragraphs.forEach(function (paragraph) {
        
              const walker = document.createTreeWalker(
                paragraph,
                NodeFilter.SHOW_TEXT
              );
        
              let node;
        
              while ((node = walker.nextNode())) {
        
                let text = node.textContent;
        
                // Limpa espaÃ§os inseparÃ¡veis de versÃµes antigas
                // e normaliza espaÃ§os entre palavras.
        
                text = text
                  .replace(/\u00A0/g, " ")
                  .replace(/[ \t\r\n]+/g, " ");
        
                // MantÃ©m palavras pequenas juntas
                // Ã  palavra que vem a seguir.
        
                text = text.replace(
                  /\b(a|an|the|of|to|and|or|in|on|at|for|with|by|as|is|are|was|were)\s+(?=\S)/gi,
                  "$1\u00A0"
                );
        
                // Evita uma Ãºltima linha com apenas
                // uma palavra. Agrupa as Ãºltimas duas
                // ou trÃªs palavras quando sÃ£o curtas.
        
                const words = text.trim().split(/\s+/);
        
                if (words.length >= 3) {
        
                  const lastThree = words.slice(-3);
                  const totalLength = lastThree.join("").length;
        
                  if (totalLength <= 25) {
        
                    text = text.replace(
                      /(\S+)[ \u00A0]+(\S+)[ \u00A0]+(\S+)(\s*)$/,
                      "$1\u00A0$2\u00A0$3$4"
                    );
        
                  } else {
        
                    text = text.replace(
                      /(\S+)[ \u00A0]+(\S+)(\s*)$/,
                      "$1\u00A0$2$3"
                    );
        
                  }
        
                } else if (words.length === 2) {
        
                  text = text.replace(
                    /(\S+)[ \u00A0]+(\S+)(\s*)$/,
                    "$1\u00A0$2$3"
                  );
        
                }
        
                node.textContent = text;
              }
            });
          }
        
          if (document.readyState === "loading") {
        
            document.addEventListener(
              "DOMContentLoaded",
              fixProjectText
            );
        
          } else {
        
            fixProjectText();
        
          }
        
        })();
      
      
      /* ==========================================
         LUNA â€” COMEÃ‡A AQUI
         ========================================== */
      
      (function () {
          "use strict";
        
          function initializeLuna() {
        
            const page = document.querySelector("body.luna-page");
        
            // Only run on Luna.
            if (!page) return;
        
            /* ======================================
               FLIPBOOK
               ====================================== */
        
            const bookElement = document.getElementById(
              "luna-flipbook"
            );
        
            const bookSection = document.querySelector(
              ".luna-book-section"
            );
        
            const previous = document.querySelector(
              ".luna-book-section .luna-prev"
            );
        
            const next = document.querySelector(
              ".luna-book-section .luna-next"
            );
        
            if (
              bookElement &&
              bookSection &&
              previous &&
              next &&
              window.jQuery &&
              typeof window.jQuery.fn.turn === "function"
            ) {
        
              const $book = window.jQuery(bookElement);
        
              const images = Array.from(
                bookElement.querySelectorAll("img")
              );
        
              /* Wait for page images */
        
              function waitForImage(img) {
        
                return new Promise(function (resolve) {
        
                  if (img.complete) {
                    resolve();
                    return;
                  }
        
                  img.addEventListener(
                    "load",
                    resolve,
                    { once: true }
                  );
        
                  img.addEventListener(
                    "error",
                    resolve,
                    { once: true }
                  );
        
                });
              }
        
              /* Responsive book dimensions */
        
              function measureBook() {
        
                const availableWidth = bookSection.clientWidth;
        
                // Keep page widths even.
                const width = Math.max(
                  2,
                  Math.floor(
                    Math.min(708, availableWidth) / 2
                  ) * 2
                );
        
                const height = Math.round(
                  width * 523 / 708
                );
        
                return {
                  width: width,
                  height: height
                };
              }
        
              function setBookHeight(height) {
        
                bookSection.style.setProperty(
                  "--luna-book-height",
                  height + "px"
                );
              }
        
              function turnPage(direction) {
        
                $book.turn(direction);
        
              }
        
              /* Initialize Turn.js after images load */
        
              Promise.all(
                images.map(waitForImage)
              ).then(function () {
        
                const size = measureBook();
        
                setBookHeight(size.height);
        
                $book.turn({
        
                  width: size.width,
                  height: size.height,
        
                  display: "double",
        
                  duration: 1000,
                  gradients: true,
                  acceleration: false,
                  elevation: 50,
                  autoCenter: false
        
                });
        
                bookElement.style.visibility = "visible";
        
                /* Arrows */
        
                previous.addEventListener(
                  "click",
                  function () {
                    turnPage("previous");
                  }
                );
        
                next.addEventListener(
                  "click",
                  function () {
                    turnPage("next");
                  }
                );
        
                /* Keyboard */
        
                document.addEventListener(
                  "keydown",
                  function (event) {
        
                    if (page.classList.contains("luna-video-open")) {
                      return;
                    }
        
                    if (
                      event.altKey ||
                      event.ctrlKey ||
                      event.metaKey
                    ) {
                      return;
                    }
        
                    const target = event.target;
        
                    if (
                      target instanceof Element &&
                      (
                        target.closest(
                          "input, textarea, select, button"
                        ) ||
                        target.isContentEditable
                      )
                    ) {
                      return;
                    }
        
                    if (event.key === "ArrowLeft") {
        
                      event.preventDefault();
                      turnPage("previous");
        
                    }
        
                    if (event.key === "ArrowRight") {
        
                      event.preventDefault();
                      turnPage("next");
        
                    }
                  }
                );
        
                /* Responsive resizing */
        
                let resizeFrame = null;
        
                window.addEventListener(
                  "resize",
                  function () {
        
                    if (resizeFrame !== null) {
                      cancelAnimationFrame(resizeFrame);
                    }
        
                    resizeFrame = requestAnimationFrame(
                      function () {
        
                        const newSize = measureBook();
        
                        $book.turn(
                          "size",
                          newSize.width,
                          newSize.height
                        );
        
                        setBookHeight(newSize.height);
        
                        resizeFrame = null;
        
                      }
                    );
                  }
                );
        
              }).catch(function (error) {
        
                console.error(
                  "Luna flipbook initialization error:",
                  error
                );
        
              });
        
            } else {
        
              console.warn(
                "Luna: check jquery.js, turn.js " +
                "and the flipbook HTML."
              );
        
            }
        
            /* ======================================
               VIDEO CONTROLS
               ====================================== */
        
            const video = document.getElementById(
              "luna-video"
            );
        
            const videoShell = document.getElementById(
              "luna-video-shell"
            );
        
            const playButton = document.getElementById(
              "luna-play"
            );
        
            const muteButton = document.getElementById(
              "luna-mute"
            );
        
            const expandButton = document.getElementById(
              "luna-expand"
            );
        
            const backdrop = document.getElementById(
              "luna-video-backdrop"
            );
        
            if (
              !video ||
              !videoShell ||
              !playButton ||
              !muteButton ||
              !expandButton ||
              !backdrop
            ) {
              return;
            }
        
            /* Initial state */
        
            video.autoplay = false;
            video.muted = true;
            video.controls = false;
            video.loop = true;
        
            /* PLAY / PAUSE */
        
            
      function updatePlayButton() {
      
          const isPlaying = !video.paused && !video.ended;
        
          playButton.dataset.state = isPlaying
            ? "playing"
            : "paused";
        
          playButton.setAttribute(
            "aria-label",
            isPlaying ? "Pause video" : "Play video"
          );
        
          videoShell.classList.toggle(
            "is-playing",
            isPlaying
          );
        }
        
        
            function togglePlayback() {
        
              if (video.paused) {
        
                const playPromise = video.play();
        
                if (
                  playPromise &&
                  typeof playPromise.catch === "function"
                ) {
        
                  playPromise.catch(function (error) {
                    console.warn(
                      "Luna video could not start:",
                      error
                    );
                    updatePlayButton();
                  });
        
                }
        
              } else {
        
                video.pause();
        
              }
        
            }
        
            playButton.addEventListener(
              "click",
              togglePlayback
            );
        
            video.addEventListener(
              "click",
              togglePlayback
            );
        
            video.addEventListener(
              "play",
              updatePlayButton
            );
        
            video.addEventListener(
              "pause",
              updatePlayButton
            );
        
            video.addEventListener(
              "ended",
              updatePlayButton
            );
        
            /* MUTE / UNMUTE */
        
            
      function updateMuteButton() {
      
          const isMuted = video.muted;
        
          muteButton.dataset.state = isMuted
            ? "muted"
            : "unmuted";
        
          muteButton.setAttribute(
            "aria-label",
            isMuted ? "Enable sound" : "Mute video"
          );
        
          muteButton.setAttribute(
            "aria-pressed",
            String(!isMuted)
          );
        }
        
        
            muteButton.addEventListener(
              "click",
              function () {
        
                video.muted = !video.muted;
                updateMuteButton();
        
              }
            );
        
            video.addEventListener(
              "volumechange",
              updateMuteButton
            );
        
            /* EXPAND / COLLAPSE */
        
            
      function updateExpandButton() {
      
          const expanded = videoShell.classList.contains(
            "is-expanded"
          );
        
          expandButton.dataset.state = expanded
            ? "expanded"
            : "closed";
        
          expandButton.setAttribute(
            "aria-label",
            expanded ? "Close expanded video" : "Expand video"
          );
        
          expandButton.setAttribute(
            "aria-pressed",
            String(expanded)
          );
        }
        
        
            function openExpandedVideo() {
        
              videoShell.classList.add("is-expanded");
              page.classList.add("luna-video-open");
        
              updateExpandButton();
        
            }
        
            
      function closeExpandedVideo() {
      
          // Fecha o vÃ­deo expandido.
          videoShell.classList.remove("is-expanded");
          page.classList.remove("luna-video-open");
        
          // Atualiza o Ã­cone.
          updateExpandButton();
        
          // Depois de restaurar o layout,
          // desliza atÃ© ao final da pÃ¡gina.
          requestAnimationFrame(function () {
        
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth"
            });
        
          });
        
        }
        
        
            expandButton.addEventListener(
              "click",
              function () {
        
                if (
                  videoShell.classList.contains("is-expanded")
                ) {
        
                  closeExpandedVideo();
        
                } else {
        
                  openExpandedVideo();
        
                }
        
              }
            );
        
            /* Click outside the video */
        
            backdrop.addEventListener(
              "click",
              closeExpandedVideo
            );
        
            /* Escape closes expanded mode */
        
            document.addEventListener(
              "keydown",
              function (event) {
        
                if (
                  event.key === "Escape" &&
                  videoShell.classList.contains("is-expanded")
                ) {
        
                  closeExpandedVideo();
        
                }
        
              }
            );
        
            /* Set initial button labels */
        
            updatePlayButton();
            updateMuteButton();
            updateExpandButton();
        
          }
        
          /* ======================================
             START LUNA
             ====================================== */
        
          if (document.readyState === "loading") {
        
            document.addEventListener(
              "DOMContentLoaded",
              initializeLuna
            );
        
          } else {
        
            initializeLuna();
        
          }
        
        })();
        
        /* ==========================================
           LUNA â€” TERMINA AQUI
           ========================================== */


/* ==========================================
   SUN AND MOON — COMEÇA AQUI
   FLIPBOOK
   ========================================== */

   (function () {
    "use strict";
  
    function initializeSunMoon() {
  
      /* ======================================
         RUN ONLY ON SUN AND MOON
         ====================================== */
  
      const page = document.querySelector(
        "body.sunmoon-page"
      );
  
      if (!page) return;
  
      /* ======================================
         ELEMENTS
         ====================================== */
  
      const bookElement = document.getElementById(
        "sunmoon-flipbook"
      );
  
      const bookSection = document.querySelector(
        ".sunmoon-book-flip"
      );
  
      const previousButton = document.getElementById(
        "sunmoon-flip-prev"
      );
  
      const nextButton = document.getElementById(
        "sunmoon-flip-next"
      );
  
      if (
        !bookElement ||
        !bookSection ||
        !previousButton ||
        !nextButton
      ) {
        return;
      }
  
      /* ======================================
         CHECK TURN.JS
         ====================================== */
  
      if (
        !window.jQuery ||
        typeof window.jQuery.fn.turn !== "function"
      ) {
  
        console.error(
          "Sun and Moon: verifica jquery.js e turn.js."
        );
  
        return;
      }
  
      const $book = window.jQuery(bookElement);
  
      /* ======================================
         IMAGES
         smp1.png — smp6.png
         ====================================== */
  
      const images = Array.from(
        bookElement.querySelectorAll("img")
      );
  
      function waitForImage(img) {
  
        return new Promise(function (resolve) {
  
          if (img.complete) {
            resolve();
            return;
          }
  
          img.addEventListener(
            "load",
            resolve,
            { once: true }
          );
  
          img.addEventListener(
            "error",
            resolve,
            { once: true }
          );
  
        });
      }
  
      /* ======================================
         RESPONSIVE DIMENSIONS
         ====================================== */
  
      function measureBook() {
  
        const availableWidth = bookSection.clientWidth;
  
        // Desktop maximum: 708px.
        // On tablet/mobile, fit the container.
        // Keep an even width for the two pages.
  
        const width = Math.max(
          2,
          Math.floor(
            Math.min(708, availableWidth) / 2
          ) * 2
        );
  
        // Preserve the original 708 × 501 ratio.
  
        const height = Math.round(
          width * 501 / 708
        );
  
        return {
          width: width,
          height: height
        };
      }
  
      function updateBookHeight(height) {
  
        bookSection.style.setProperty(
          "--sunmoon-book-height",
          height + "px"
        );
      }
  
      /* ======================================
         BUTTON STATES
         ====================================== */
  
      function updateButtons() {
  
        const currentPage = $book.turn("page");
        const totalPages = $book.turn("pages");
  
        previousButton.disabled = currentPage <= 1;
        nextButton.disabled = currentPage >= totalPages;
      }
  
      /* ======================================
         PAGE NAVIGATION
         ====================================== */
  
      function turnPage(direction) {
  
        $book.turn(direction);
  
      }
  
      /* ======================================
         INITIALIZE AFTER IMAGES LOAD
         ====================================== */
  
      Promise.all(
        images.map(waitForImage)
      ).then(function () {
  
        const size = measureBook();
  
        updateBookHeight(size.height);
  
        /* ====================================
           TURN.JS
           ==================================== */
  
        $book.turn({
  
          width: size.width,
          height: size.height,
  
          display: "double",
  
          duration: 1000,
          gradients: true,
          acceleration: false,
          elevation: 50,
          autoCenter: false,
  
          when: {
  
            turned: function () {
              updateButtons();
            }
  
          }
  
        });
  
        /* Show book after initialization */
  
        bookElement.style.visibility = "visible";
  
        updateButtons();
  
        /* ====================================
           CLICK ARROWS
           ==================================== */
  
        previousButton.addEventListener(
          "click",
          function () {
  
            turnPage("previous");
  
          }
        );
  
        nextButton.addEventListener(
          "click",
          function () {
  
            turnPage("next");
  
          }
        );
  
        /* ====================================
           KEYBOARD
           ==================================== */
  
        document.addEventListener(
          "keydown",
          function (event) {
  
            if (
              event.altKey ||
              event.ctrlKey ||
              event.metaKey
            ) {
              return;
            }
  
            const target = event.target;
  
            if (
              target instanceof Element &&
              (
                target.closest(
                  "input, textarea, select"
                ) ||
                target.isContentEditable
              )
            ) {
              return;
            }
  
            if (event.key === "ArrowLeft") {
  
              event.preventDefault();
              turnPage("previous");
  
            }
  
            if (event.key === "ArrowRight") {
  
              event.preventDefault();
              turnPage("next");
  
            }
  
          }
        );
  
        /* ====================================
           RESPONSIVE RESIZE
           ==================================== */
  
        let resizeFrame = null;
  
        window.addEventListener(
          "resize",
          function () {
  
            if (resizeFrame !== null) {
              cancelAnimationFrame(resizeFrame);
            }
  
            resizeFrame = requestAnimationFrame(
              function () {
  
                const newSize = measureBook();
  
                $book.turn(
                  "size",
                  newSize.width,
                  newSize.height
                );
  
                updateBookHeight(newSize.height);
  
                resizeFrame = null;
  
              }
            );
  
          }
        );
  
      }).catch(function (error) {
  
        console.error(
          "Sun and Moon flipbook error:",
          error
        );
  
      });
  
    }
  
    /* ======================================
       START
       ====================================== */
  
    if (document.readyState === "loading") {
  
      document.addEventListener(
        "DOMContentLoaded",
        initializeSunMoon
      );
  
    } else {
  
      initializeSunMoon();
  
    }
  
  })();
  
  /* ==========================================
     SUN AND MOON — TERMINA AQUI
     ========================================== */









/* ==========================================
   CUSTOM CURSOR — COMEÇA AQUI
   ========================================== */

   (function () {
    "use strict";
  
    /* ======================================
       DEVICE SUPPORT
       ====================================== */
  
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
  
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
  
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }
  
    /* ======================================
       INITIALIZATION
       ====================================== */
  
    function initCursor() {
  
      /* Avoid duplicate cursors */
  
      if (document.querySelector(".custom-cursor")) {
        return;
      }
  
      /* CREATE CURSOR */
  
      const cursor = document.createElement("div");
  
      cursor.className = "custom-cursor";
  
      cursor.setAttribute(
        "aria-hidden",
        "true"
      );
  
      document.body.appendChild(cursor);
  
      const root = document.documentElement;
  
      /* ======================================
         POSITION
         ====================================== */
  
      let targetX = 0;
      let targetY = 0;
  
      let currentX = 0;
      let currentY = 0;
  
      let initialized = false;
  
      let frameId = null;
  
      let lastTarget = null;
  
      /* ======================================
         RENDER POSITION
  
         Transform only.
         No left/top updates.
         ====================================== */
  
      function setPosition(x, y) {
  
        cursor.style.transform =
          "translate3d(" +
          x +
          "px, " +
          y +
          "px, 0) translate(-50%, -50%)";
  
      }
  
      /* ======================================
         SMOOTH MOVEMENT
  
         Runs only while the circle
         is catching up with the mouse.
         ====================================== */
  
      function animate() {
  
        const easing = 0.32;
  
        const dx = targetX - currentX;
        const dy = targetY - currentY;
  
        currentX += dx * easing;
        currentY += dy * easing;
  
        setPosition(currentX, currentY);
  
        if (
          Math.abs(dx) > 0.5 ||
          Math.abs(dy) > 0.5
        ) {
  
          frameId = requestAnimationFrame(
            animate
          );
  
        } else {
  
          currentX = targetX;
          currentY = targetY;
  
          setPosition(currentX, currentY);
  
          frameId = null;
  
        }
  
      }
  
      /* ======================================
         HOVER DETECTION
  
         Only update when the element
         under the mouse changes.
         ====================================== */
  
      function updateHover(target) {
  
        if (target === lastTarget) {
          return;
        }
  
        lastTarget = target;
  
        const interactive =
          target instanceof Element
            ? target.closest(
                "a, button, input, select, textarea, " +
                "[role='button'], .project, " +
                ".about-gallery-item"
              )
            : null;
  
        cursor.classList.toggle(
          "is-hovering",
          Boolean(interactive)
        );
  
      }
  
      /* ======================================
         MOUSE MOVEMENT
  
         One movement listener only.
         No duplicated pointermove.
         ====================================== */
  
      window.addEventListener(
        "mousemove",
        function (event) {
  
          targetX = event.clientX;
          targetY = event.clientY;
  
          if (!initialized) {
  
            currentX = targetX;
            currentY = targetY;
  
            initialized = true;
  
            setPosition(currentX, currentY);
  
          }
  
          /* Enable the custom cursor once */
  
          if (!root.classList.contains(
            "has-custom-cursor"
          )) {
  
            root.classList.add(
              "has-custom-cursor"
            );
  
          }
  
          if (!cursor.classList.contains(
            "is-visible"
          )) {
  
            cursor.classList.add(
              "is-visible"
            );
  
          }
  
          updateHover(event.target);
  
          /* Never start duplicate animations */
  
          if (frameId === null) {
  
            frameId = requestAnimationFrame(
              animate
            );
  
          }
  
        },
        {
          capture: true,
          passive: true
        }
      );
  
      /* ======================================
         MOUSE RE-ENTRY
  
         Keep native cursor hidden.
         Reset the circle to the re-entry
         position so it doesn't fly in
         from its previous coordinates.
         ====================================== */
  
      document.documentElement.addEventListener(
        "mouseenter",
        function (event) {
  
          if (!initialized) return;
  
          if (
            event.clientX < 0 ||
            event.clientY < 0 ||
            event.clientX >= window.innerWidth ||
            event.clientY >= window.innerHeight
          ) {
            return;
          }
  
          targetX = event.clientX;
          targetY = event.clientY;
  
          currentX = targetX;
          currentY = targetY;
  
          if (frameId !== null) {
  
            cancelAnimationFrame(frameId);
            frameId = null;
  
          }
  
          setPosition(currentX, currentY);
  
          cursor.classList.add("is-visible");
  
        }
      );
  
      /* ======================================
         CLICK EFFECT
         ====================================== */
  
      window.addEventListener(
        "mousedown",
        function () {
  
          cursor.classList.add(
            "is-pressed"
          );
  
        },
        true
      );
  
      window.addEventListener(
        "mouseup",
        function () {
  
          cursor.classList.remove(
            "is-pressed"
          );
  
        },
        true
      );
  
      /* ======================================
         WINDOW FOCUS
  
         Keep the cursor CSS active.
         ====================================== */
  
      window.addEventListener(
        "blur",
        function () {
  
          cursor.classList.remove(
            "is-visible",
            "is-pressed"
          );
  
          if (frameId !== null) {
  
            cancelAnimationFrame(frameId);
            frameId = null;
  
          }
  
        }
      );
  
      /* ======================================
         TAB VISIBILITY
         ====================================== */
  
      document.addEventListener(
        "visibilitychange",
        function () {
  
          if (document.hidden) {
  
            cursor.classList.remove(
              "is-visible",
              "is-pressed"
            );
  
            if (frameId !== null) {
  
              cancelAnimationFrame(frameId);
              frameId = null;
  
            }
  
          }
  
        }
      );
  
    }
  
    /* ======================================
       START
       ====================================== */
  
    if (document.readyState === "loading") {
  
      document.addEventListener(
        "DOMContentLoaded",
        initCursor,
        { once: true }
      );
  
    } else {
  
      initCursor();
  
    }
  
  })();
  
  /* ==========================================
     CUSTOM CURSOR — TERMINA AQUI
     ========================================== */
  
// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><a href="Chapter-00.html">Flux, Redux, and SwiftUI</a></li><li class="chapter-item expanded affix "><li class="spacer"></li><li class="chapter-item expanded affix "><li class="part-title">ImmutableData Intro</li><li class="chapter-item expanded "><a href="Chapter-01.html"><strong aria-hidden="true">1.</strong> ImmutableData</a></li><li class="chapter-item expanded "><a href="Chapter-02.html"><strong aria-hidden="true">2.</strong> ImmutableUI</a></li><li class="chapter-item expanded affix "><li class="part-title">Counter App</li><li class="chapter-item expanded "><a href="Chapter-03.html"><strong aria-hidden="true">3.</strong> CounterData</a></li><li class="chapter-item expanded "><a href="Chapter-04.html"><strong aria-hidden="true">4.</strong> CounterUI</a></li><li class="chapter-item expanded "><a href="Chapter-05.html"><strong aria-hidden="true">5.</strong> Counter.app</a></li><li class="chapter-item expanded affix "><li class="part-title">Animals App</li><li class="chapter-item expanded "><a href="Chapter-06.html"><strong aria-hidden="true">6.</strong> AnimalsData</a></li><li class="chapter-item expanded "><a href="Chapter-07.html"><strong aria-hidden="true">7.</strong> AnimalsDataClient</a></li><li class="chapter-item expanded "><a href="Chapter-08.html"><strong aria-hidden="true">8.</strong> AnimalsUI</a></li><li class="chapter-item expanded "><a href="Chapter-09.html"><strong aria-hidden="true">9.</strong> Animals.app</a></li><li class="chapter-item expanded affix "><li class="part-title">Quakes App</li><li class="chapter-item expanded "><a href="Chapter-10.html"><strong aria-hidden="true">10.</strong> QuakesData</a></li><li class="chapter-item expanded "><a href="Chapter-11.html"><strong aria-hidden="true">11.</strong> QuakesDataClient</a></li><li class="chapter-item expanded "><a href="Chapter-12.html"><strong aria-hidden="true">12.</strong> QuakesUI</a></li><li class="chapter-item expanded "><a href="Chapter-13.html"><strong aria-hidden="true">13.</strong> Quakes.app</a></li><li class="chapter-item expanded affix "><li class="part-title">Animals App Extension</li><li class="chapter-item expanded "><a href="Chapter-14.html"><strong aria-hidden="true">14.</strong> AnimalsData</a></li><li class="chapter-item expanded "><a href="Chapter-15.html"><strong aria-hidden="true">15.</strong> AnimalsDataServer</a></li><li class="chapter-item expanded "><a href="Chapter-16.html"><strong aria-hidden="true">16.</strong> AnimalsDataClient</a></li><li class="chapter-item expanded "><a href="Chapter-17.html"><strong aria-hidden="true">17.</strong> Animals.app</a></li><li class="chapter-item expanded affix "><li class="part-title">Performance</li><li class="chapter-item expanded "><a href="Chapter-18.html"><strong aria-hidden="true">18.</strong> Performance</a></li><li class="chapter-item expanded "><a href="Chapter-19.html"><strong aria-hidden="true">19.</strong> Benchmarks</a></li><li class="chapter-item expanded affix "><li class="spacer"></li><li class="chapter-item expanded affix "><li class="part-title">Next Steps</li><li class="chapter-item expanded "><a href="Chapter-20.html"><strong aria-hidden="true">20.</strong> Next Steps</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);

// Plain CSS cross-document view transitions between any
// link to a post and the post: the cover and the title travel, and travel back.
// The paper travels, the ink does not: DrawnCover still draws itself on arrival.
// The opt-in must be known before the first paint or the browser drops the
// transition, so React hoists the style into <head> (href + precedence).
const CSS = `
@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }
::view-transition-group(*) { animation-duration: 400ms; animation-timing-function: cubic-bezier(.3,.7,.2,1); }
::view-transition-old(post-cover) { animation-duration: 180ms; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 200ms; }
`;

// Two names, given only to the pair that is moving: a post can be linked twice
// on a page (Latest and the archive), and a name used twice cancels it all.
// They are given from a constructed stylesheet, never on the elements: this runs
// before React hydrates, and an attribute it did not render is a mismatch.
export const POST_TRANSITION_SCRIPT = `(function(){
if(!("onpagereveal" in window)||!document.adoptedStyleSheets)return;
var sheet=new CSSStyleSheet();document.adoptedStyleSheets=[].concat(Array.from(document.adoptedStyleSheets),sheet);
function path(e){var s="";for(;e&&e.parentElement;e=e.parentElement)s=">:nth-child("+(Array.prototype.indexOf.call(e.parentElement.children,e)+1)+")"+s;return ":root"+s}
function set(cover,title){sheet.replaceSync((cover?path(cover)+"{view-transition-name:post-cover}":"")+(title?path(title)+"{view-transition-name:post-title}":""))}
function clear(){sheet.replaceSync("")}
function mark(a,to){set(document.querySelector('[data-cover-for="'+to+'"]')||a.querySelector("[data-cover]"),a.querySelector("[data-post-title]"))}
function hero(){sheet.replaceSync("[data-post-hero]{view-transition-name:post-cover}[data-post-heading]{view-transition-name:post-title}")}
var isPost=function(p){return /^\\/blog\\/[^/.]+$/.test(p)};
var last=null;
addEventListener("click",function(e){last=e.target.closest&&e.target.closest("a[href]")||null},true);
addEventListener("pageswap",function(e){if(!e.viewTransition||!e.activation)return;var to=new URL(e.activation.entry.url).pathname;clear();
if(isPost(to)&&last&&new URL(last.href).pathname===to)mark(last,to);else if(isPost(location.pathname))hero()});
addEventListener("pagereveal",function(e){clear();if(!e.viewTransition)return;
var act=window.navigation&&navigation.activation;var from=act&&act.from&&act.from.url?new URL(act.from.url).pathname:"";
if(isPost(location.pathname))hero();else if(isPost(from)){var a=last&&new URL(last.href).pathname===from?last:document.querySelector('a[href="'+from+'"]:has([data-cover])')||document.querySelector('a[href="'+from+'"]');if(a)mark(a,from)}
e.viewTransition.finished.finally(clear)});
})()`.replace(/\n/g, "");

export function PostTransition() {
  return (
    <style href="post-transition" precedence="high">
      {CSS}
    </style>
  );
}

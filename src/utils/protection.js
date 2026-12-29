// Anti-copy protection functionality
const message = "Desculpe, o clique com o botão direito foi desativado.";

// Mouse blocking
function initMouseProtection() {
  function clickIE() {
    if (document.all) {
      (message);
      return false;
    }
  }
  
  function clickNS(e) {
    if (document.layers || (document.getElementById && !document.all)) {
      if (e.which === 2 || e.which === 3) {
        (message);
        return false;
      }
    }
  }
  
  if (document.layers) {
    document.captureEvents(Event.MOUSEDOWN);
    document.onmousedown = clickNS;
  } else {
    document.onmouseup = clickNS;
    document.oncontextmenu = clickIE;
  }
  
  document.oncontextmenu = () => false;
}

// Keyboard shortcuts protection
const shortcut = {
  all_shortcuts: {},
  add: function(a, b, c) {
    const d = {
      type: "keydown",
      propagate: false,
      disable_in_input: false,
      target: document,
      keycode: false
    };
    
    if (c) {
      for (let e in d) {
        if (typeof c[e] === "undefined") c[e] = d[e];
      }
    } else {
      c = d;
    }
    
    const e = function(d) {
      d = d || window.event;
      if (c.disable_in_input) {
        let e = d.target || d.srcElement;
        if (e.nodeType === 3) e = e.parentNode;
        if (e.tagName === "INPUT" || e.tagName === "TEXTAREA") return;
      }
      
      let code = d.keyCode || d.which;
      let char = String.fromCharCode(code).toLowerCase();
      
      if (code === 188) char = ",";
      if (code === 190) char = ".";
      
      const f = a.split("+");
      let g = 0;
      const modifiers = {
        shift: { wanted: false, pressed: false },
        ctrl: { wanted: false, pressed: false },
        alt: { wanted: false, pressed: false },
        meta: { wanted: false, pressed: false }
      };
      
      if (d.ctrlKey) modifiers.ctrl.pressed = true;
      if (d.shiftKey) modifiers.shift.pressed = true;
      if (d.altKey) modifiers.alt.pressed = true;
      if (d.metaKey) modifiers.meta.pressed = true;
      
      for (let i = 0; i < f.length; i++) {
        const k = f[i];
        if (k === "ctrl" || k === "control") {
          g++;
          modifiers.ctrl.wanted = true;
        } else if (k === "shift") {
          g++;
          modifiers.shift.wanted = true;
        } else if (k === "alt") {
          g++;
          modifiers.alt.wanted = true;
        } else if (k === "meta") {
          g++;
          modifiers.meta.wanted = true;
        } else if (k.length > 1) {
          if (c.keycode) {
            if (c.keycode === code) g++;
          }
        } else {
          if (char === k) g++;
        }
      }
      
      if (g === f.length &&
          modifiers.ctrl.pressed === modifiers.ctrl.wanted &&
          modifiers.shift.pressed === modifiers.shift.wanted &&
          modifiers.alt.pressed === modifiers.alt.wanted &&
          modifiers.meta.pressed === modifiers.meta.wanted) {
        b(d);
        if (!c.propagate) {
          d.cancelBubble = true;
          d.returnValue = false;
          if (d.stopPropagation) {
            d.stopPropagation();
            d.preventDefault();
          }
          return false;
        }
      }
    };
    
    this.all_shortcuts[a] = {
      callback: e,
      target: c.target,
      event: c.type
    };
    
    if (c.target.addEventListener) {
      c.target.addEventListener(c.type, e, false);
    } else if (c.target.attachEvent) {
      c.target.attachEvent("on" + c.type, e);
    } else {
      c.target["on" + c.type] = e;
    }
  }
};

// Selection protection
function initSelectionProtection() {
  function disableselect() {
    return false;
  }
  
  function reEnable() {
    return true;
  }
  
  document.onselectstart = () => false;
  
  if (window.sidebar) {
    document.onmousedown = disableselect;
    document.onclick = reEnable;
  }
}

// Key combinations protection
function initKeyProtection() {
  document.onkeydown = function(e) {
    if (e.keyCode === 123) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode === 'I'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode === 'J'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.keyCode === 'U'.charCodeAt(0)) return false;
  };
  
  const redirectUrl = "https://bodylean7.tk/WP/anti-pilantra/";
  shortcut.add("esc", () => { top.location.href = redirectUrl; });
  shortcut.add("Ctrl+F", () => { top.location.href = redirectUrl; });
  shortcut.add("Option+Command+U", () => { top.location.href = redirectUrl; });
  shortcut.add("Command + U", () => { top.location.href = redirectUrl; });
  shortcut.add("Ctrl+U", () => { top.location.href = redirectUrl; });
}

// Initialize all protections
export function initProtection() {
  initMouseProtection();
  initSelectionProtection();
  initKeyProtection();
}
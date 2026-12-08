/* Glossary words inside a sentence (_includes/term.html).
 *
 * The page ships each glossary word as a plain link to its entry on
 * /glossary.html, so it works with no JavaScript. This script turns each
 * link into a button that opens the definition right there, under the
 * sentence:
 *   - a real <button>, so it works with a keyboard (Enter/Space) and screen
 *     readers announce it as "kernel, show definition, button, collapsed"
 *   - aria-expanded and aria-controls tell assistive tech what it opens
 *   - no hover pop-ups (WCAG 1.4.13): it opens on click and stays open
 *   - the word stays inline, so the rest of the sentence doesn't jump to a
 *     new line until the definition is opened
 */
(function () {
  var links = document.querySelectorAll('a.glossary-term');
  for (var i = 0; i < links.length; i++) {
    (function (link, n) {
      var id = 'glossary-def-' + n;

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'glossary-toggle';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', id);
      button.textContent = link.textContent;
      var hint = document.createElement('span');
      hint.className = 'sr-only';
      hint.textContent = ', show definition';
      button.appendChild(hint);

      var def = document.createElement('span');
      def.id = id;
      def.className = 'glossary-def';
      def.hidden = true;
      def.appendChild(document.createTextNode(link.getAttribute('data-definition') + ' '));
      var more = document.createElement('a');
      more.href = link.getAttribute('href');
      more.textContent = 'Full glossary entry for ' + link.getAttribute('data-term');
      def.appendChild(more);

      button.addEventListener('click', function () {
        var open = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', open ? 'false' : 'true');
        def.hidden = open;
      });

      var wrap = document.createElement('span');
      wrap.className = 'glossary-term-wrap';
      wrap.appendChild(button);
      wrap.appendChild(def);
      link.parentNode.replaceChild(wrap, link);
    })(links[i], i + 1);
  }
})();

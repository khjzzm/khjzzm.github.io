// Code Copy Button Functionality
(function() {
  'use strict';

  function addCopyButtons() {
    const codeBlocks = document.querySelectorAll('div.highlighter-rouge');

    codeBlocks.forEach(function(block) {
      // Skip if already has button
      if (block.querySelector('.copy-button')) return;

      // Create button
      const button = document.createElement('button');
      button.className = 'copy-button';
      button.textContent = '복사';
      button.setAttribute('aria-label', '코드 복사');

      // Add click handler
      button.addEventListener('click', function() {
        const code = block.querySelector('code');
        const text = code ? code.textContent : '';

        navigator.clipboard.writeText(text).then(function() {
          button.textContent = '복사됨';
          button.classList.add('copied');

          setTimeout(function() {
            button.textContent = '복사';
            button.classList.remove('copied');
          }, 2000);
        }).catch(function(err) {
          console.error('Failed to copy:', err);
          button.textContent = '실패';

          setTimeout(function() {
            button.textContent = '복사';
          }, 2000);
        });
      });

      // Make block relative for positioning
      block.style.position = 'relative';
      block.appendChild(button);
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addCopyButtons);
  } else {
    addCopyButtons();
  }
})();

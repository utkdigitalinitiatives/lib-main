(function (Drupal) {
  'use strict';

  Drupal.behaviors.primoSearch = {
    attach: function (context, settings) {
      once('primo-search', '#utk--search-bar', context).forEach(function (primoSearch) {
        primoSearch.addEventListener("submit", (e) => {
          e.preventDefault();
          const searchVal = document.getElementById('search-bar-input').value;
          if (searchVal.length > 0) {
            window.location.assign('https://utk.primo.exlibrisgroup.com/discovery/search?vid=01UTN_KNOXVILLE:01UTK&search_scope=MyInst_and_CI&tab=Everything&onCampus=false&group=GUEST&query=any,contains,' + searchVal);
          }
        });

        window.setOneSearch = function () {
          const advanced = document.getElementById('advanced-search-link-container');
          if (advanced) {
            advanced.classList.remove('d-none');
          }
        };

        window.setSiteSearch = function () {
          const advanced = document.getElementById('advanced-search-link-container');
          if (advanced) {
            advanced.classList.add('d-none');
          }
        };
      });
    }
  };
})(Drupal);
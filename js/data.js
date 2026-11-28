/*
  COMMISSION STATUS SETTING
  Change only this number:
  1 = open commissions
  0 = closed commissions
*/
const COMMISSION_STATUS = 1;

// Portfolio modals, portrait sets, and commission text
window.MAGNET_DATA = {
  commissionStatus: COMMISSION_STATUS,

  modalContent: {
    prototype: {
      title: 'CAD / Design Project Samples',
      description: 'A closer look at my CAD and design work, grouped into two project samples.',
      body: `
        <div class="modal-project">
          <h4>Project 1</h4>
          <p>
            This project for my Physics Laboratory involves constructing a compound machine that utilizes several simple machines, including levers, gears, and wheel and axles, to achieve mechanical advantage
          </p>

          <div class="modal-project-grid">
            <figure class="modal-media-card wide">
              <img src="assets/img/cad-project-1-a.jpg" alt="CAD Design Project 1 image 1">
              <figcaption>Project 1 — Exploded View</figcaption>
            </figure>

            <figure class="modal-media-card tall">
              <img src="assets/img/cad-project-1-b.jpg" alt="CAD Design Project 1 image 2">
              <figcaption>Project 1 — Final 3D Print</figcaption>
            </figure>
          </div>
        </div>

        <div class="modal-project">
          <h4>Project 2</h4>
          <p>
            This project is for my Computer-Aided Design and Drafting class; we need to 3D print and build a model of an aircraft.
          </p>

          <div class="modal-project-grid">
            <figure class="modal-media-card landscape">
              <img src="assets/img/cad-project-2-a.jpg" alt="CAD Design Project 2 image">
              <figcaption>Project 2 — raw ABS print</figcaption>
            </figure>

            <figure class="modal-media-card vertical-video">
              <video controls playsinline preload="metadata">
                <source src="assets/media/cad-project-2-video.mp4" type="video/mp4">
                Your browser does not support the video tag.
              </video>
              <figcaption>Project 2 — vertical process / proof video</figcaption>
            </figure>
          </div>
        </div>
      `
    },
    motion: {
      title: 'Motion section under construction',
      description: 'This part is not ready yet.',
      body: `
        <div class="under-construction">
          <div class="under-construction-icon">!</div>
          <h4>Under construction</h4>
          <p>
            This section will be updated soon.
          </p>
        </div>
      `
    },
    commission: {
      title: 'Commission samples under construction',
      description: 'This part is not ready yet.',
      body: `
        <div class="under-construction">
          <div class="under-construction-icon">!</div>
          <h4>Under construction</h4>
          <p>
            My commission sample area is still being organized.
          </p>
        </div>
      `
    }
  },

  portraitSets: {
    closed: [
      { idle: 'assets/img/closed-sleep-1.jpg', hover: 'assets/img/closed-sleep-hover-1.jpg' },
      { idle: 'assets/img/closed-sleep-2.jpg', hover: 'assets/img/closed-sleep-hover-2.jpg' },
      { idle: 'assets/img/closed-sleep-3.jpg', hover: 'assets/img/closed-sleep-hover-3.jpg' }
    ],
    open: [
      { idle: 'assets/img/open-work-1.jpg', hover: 'assets/img/open-work-hover-1.jpg' },
      { idle: 'assets/img/open-work-2.jpg', hover: 'assets/img/open-work-hover-2.jpg' },
      { idle: 'assets/img/open-work-3.jpg', hover: 'assets/img/open-work-hover-3.jpg' }
    ]
  },

  openHoverTexts: ['What?', 'Wut', 'Que', 'Ano?'],

  copyByStatus: {
    open: {
      pill: 'Open for selected commissions',
      badge: 'Commissions open',
      heading: 'Work with me',
      text: 'I’m open to custom work in engineering design, 3D modeling, video editing, and mixed creative projects. Rates, turnaround, and scope depend on the request. The best way to start is to send a short message with your idea, references, expected deliverables, and your target deadline.'
    },
    closed: {
      pill: 'Closed for commissions',
      badge: 'Commissions closed',
      heading: 'Commissions are closed',
      text: 'I’m currently not accepting commissions right now. You can still browse my work, save your idea for later, and check back when slots open again. Follow me or message me for future availability updates.'
    }
  }
};

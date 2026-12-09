/* ==========================================================================
   PranaMotion Physiotherapy & Rehabilitation Clinic — Interactive Logic
   ========================================================================== */

(() => {
  const TREATMENT_DETAILS = {
    orthopedic: {
      badge: 'Orthopedic Physiotherapy',
      title: 'Joint, Muscle & Arthritis Rehabilitation',
      summary: 'Designed for knee osteoarthritis, frozen shoulder, plantar fasciitis, ankle sprains, and post-fracture joint stiffness.',
      sessionInfo: '45 mins per session • Clinic & Home Visit',
      modalities: [
        'Maitland & Mulligan joint mobilization for painless range recovery',
        'Interferential Therapy (IFT), Therapeutic Ultrasound & Wax Bath',
        'Progressive resistance training & posture realignment',
        'Guided daily home maintenance exercises'
      ],
      selectValue: 'Orthopedic Physiotherapy'
    },
    spine: {
      badge: 'Back & Neck Pain Relief',
      title: 'Non-Surgical Spine & Sciatica Protocol',
      summary: 'Targeted care for L4-L5 / L5-S1 slip disc (PIVD), radiating sciatica leg pain, cervical spondylosis, and desk-posture neck strain.',
      sessionInfo: '45 mins per session • Most Requested in Anisabad',
      modalities: [
        'McKenzie directional preference & spinal decompression traction',
        'Myofascial trigger-point release & certified Dry Needling',
        'Deep heat, TENS & IFT neuro-analgesic pain relief',
        'Core stabilization & sitting/sleeping ergonomics coaching'
      ],
      selectValue: 'Back & Neck Pain Relief'
    },
    sports: {
      badge: 'Sports Injury Rehabilitation',
      title: 'Athletic Recovery & Return-to-Play Lab',
      summary: 'Structured recovery for ACL/MCL ligament reconstruction, meniscus tears, rotator cuff tendinitis, tennis elbow, and hamstring pulls.',
      sessionInfo: '50 mins per session • Led by Dr. Vikramaditya Singh',
      modalities: [
        'Kinesio taping & biomechanical movement screening',
        'Cryotherapy, soft-tissue mobilization & dry needling',
        'Proprioceptive balance, agility & eccentric loading drills',
        'Sport-specific return-to-ground clearance testing'
      ],
      selectValue: 'Sports Injury Rehabilitation'
    },
    neuro: {
      badge: 'Neurological Physiotherapy',
      title: 'Stroke, Nerve & Balance Restoration',
      summary: 'Compassionate neuro-rehabilitation for post-stroke hemiplegia, Bell\'s palsy facial weakness, Parkinson\'s disease, and nerve palsies.',
      sessionInfo: '60 mins per session • Clinic Gait Lab or Patna Home Care',
      modalities: [
        'PNF (Proprioceptive Neuromuscular Facilitation) & NDT techniques',
        'Parallel-bar gait re-education, weight-shift & balance training',
        'Functional Electrical Stimulation (FES) for weak muscle activation',
        'Hands-on family caregiver coaching for safe daily transfers'
      ],
      selectValue: 'Neurological Physiotherapy'
    },
    surgical: {
      badge: 'Post-Surgical Rehabilitation',
      title: 'TKR, THR & Spine Post-Op Milestones',
      summary: 'Doctor-coordinated day-by-day recovery after Total Knee Replacement, Total Hip Replacement, arthroscopy, or spinal fixation surgery.',
      sessionInfo: '45–60 mins • Home Visits Available Post-Discharge',
      modalities: [
        'Safe early mobilization & edema/swelling management',
        'Gradual knee/hip flexion degree milestones (0° to 120°+)',
        'Walker-to-cane weaning & stair-climbing confidence',
        'Close coordination with your orthopedic surgeon\'s discharge protocol'
      ],
      selectValue: 'Post-Surgical Rehabilitation'
    },
    'pediatric-geriatric': {
      badge: 'Pediatric & Geriatric Care',
      title: 'Gentle Developmental & Senior Mobility Care',
      summary: 'Age-appropriate care for children with cerebral palsy or delayed milestones, and seniors managing osteoporosis, vertigo, or fall risk.',
      sessionInfo: '45 mins per session • Ground-Floor Accessible Clinic',
      modalities: [
        'Play-based Neuro-Developmental Therapy (NDT) for children',
        'Senior balance, grip strength & fall-prevention conditioning',
        'Gentle joint lubrication & breathing endurance exercises',
        'Comfortable private cabins or doorstep home visits in Patna'
      ],
      selectValue: 'Pediatric & Geriatric Care'
    }
  };

  const HOW_STEPS = [
    {
      img: 'assets/images/how-it-works.jpg',
      alt: 'Physiotherapist reviewing a rehabilitation tablet plan with patient',
      title: 'Step 01 • Instant Scheduling',
      sub: 'Morning & evening slots available Mon–Sun in Anisabad'
    },
    {
      img: 'assets/images/about-neck.jpg',
      alt: 'Hands-on physiotherapy diagnosis and cervical mobilization session',
      title: 'Step 02 • Root-Cause Clinical Assessment',
      sub: '1-on-1 evaluation + pain-relief therapy on your very first visit'
    },
    {
      img: 'assets/images/clinic-facility.jpg',
      alt: 'Modern rehabilitation gym at PranaMotion Clinic in Patna',
      title: 'Step 03 • Measurable Mobility Gains',
      sub: 'Weekly strength tracking & guided home posture habits'
    }
  ];

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // 1. Mobile Navigation Drawer
  const mobileDrawer = $('#mobileDrawer');
  const menuToggleBtn = $('#menuToggleBtn');

  function toggleDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', () => toggleDrawer(true));
  }
  $$('[data-close-drawer]').forEach(el => {
    el.addEventListener('click', () => toggleDrawer(false));
  });

  // 2. Modal System
  const appModal = $('#appModal');
  const modalBody = $('#modalBody');

  function openModal(html) {
    if (!appModal || !modalBody) return;
    modalBody.innerHTML = html;
    appModal.classList.add('is-open');
    appModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!appModal) return;
    appModal.classList.remove('is-open');
    appModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  $$('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      toggleDrawer(false);
    }
  });

  // 3. Treatments Category Filter & Detail Modal
  const filterTabs = $$('.filter-tab');
  const treatmentCards = $$('.treatment-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });

      treatmentCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  $$('[data-treatment-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const info = TREATMENT_DETAILS[btn.dataset.treatmentId];
      if (!info) return;
      openModal(`
        <span class="pill pill--stone">${info.badge}</span>
        <h3 id="modalTitle" style="font-family:var(--font-serif);font-size:2rem;margin:.7rem 0 .4rem;">${info.title}</h3>
        <p style="color:var(--ink-700);margin:0 0 .5rem;">${info.summary}</p>
        <p style="font-size:.82rem;font-weight:700;color:var(--forest-800);margin:0;">${info.sessionInfo}</p>
        <ul class="modal-protocol-list">
          ${info.modalities.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <button type="button" class="btn btn--lime btn--full" id="modalBookTreatmentBtn">
          Book ${info.badge} ↗
        </button>
      `);

      const bookBtn = $('#modalBookTreatmentBtn');
      if (bookBtn) {
        bookBtn.addEventListener('click', () => {
          closeModal();
          preselectBooking({ treatment: info.selectValue });
        });
      }
    });
  });

  // 4. How It Works Interactive Switcher
  const howSteps = $$('.how-step');
  const howVisualImg = $('#howVisualImg');
  const howVisualCaption = $('#howVisualCaption');

  howSteps.forEach(stepBtn => {
    stepBtn.addEventListener('click', () => {
      const idx = Number(stepBtn.dataset.step);
      const data = HOW_STEPS[idx];
      if (!data) return;

      howSteps.forEach(s => {
        const active = s === stepBtn;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-selected', String(active));
      });

      if (howVisualImg) {
        howVisualImg.style.opacity = '0.35';
        setTimeout(() => {
          howVisualImg.src = data.img;
          howVisualImg.alt = data.alt;
          howVisualImg.style.opacity = '1';
        }, 140);
      }
      if (howVisualCaption) {
        howVisualCaption.innerHTML = `<strong>${data.title}</strong><span>${data.sub}</span>`;
      }
    });
  });

  // 5. Packages Clinic vs Home Visit Pricing Toggle
  let activePackageMode = 'clinic';
  const visitToggleBtns = $$('.visit-toggle__btn');
  const packagePrices = $$('.package-price strong');

  visitToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activePackageMode = btn.dataset.visitMode;
      visitToggleBtns.forEach(b => b.classList.toggle('is-active', b === btn));
      packagePrices.forEach(priceEl => {
        priceEl.textContent = activePackageMode === 'home'
          ? priceEl.dataset.homePrice
          : priceEl.dataset.clinicPrice;
      });
    });
  });

  $$('[data-select-package]').forEach(btn => {
    btn.addEventListener('click', () => {
      preselectBooking({
        packageName: btn.dataset.selectPackage,
        visitMode: activePackageMode === 'home' ? 'Home Visit (Patna)' : 'Clinic Visit (Anisabad)'
      });
    });
  });

  // 6. Doctor Card Book Triggers
  $$('[data-select-doctor]').forEach(btn => {
    btn.addEventListener('click', () => {
      preselectBooking({ doctor: btn.dataset.selectDoctor });
    });
  });

  // 7. Clinic Tour Seal & Featured Story Modal
  const clinicTourBtn = $('#clinicTourBtn');
  if (clinicTourBtn) {
    clinicTourBtn.addEventListener('click', () => {
      openModal(`
        <span class="pill pill--stone">+ Inside PranaMotion Anisabad</span>
        <h3 id="modalTitle" style="font-family:var(--font-serif);font-size:2rem;margin:.7rem 0 .5rem;">Equipped For Complete Pain &amp; Mobility Recovery</h3>
        <img src="assets/images/clinic-facility.jpg" alt="PranaMotion Anisabad rehabilitation clinic" style="border-radius:14px;margin-bottom:1rem;">
        <ul class="modal-protocol-list">
          <li><strong>Ground-Floor Access:</strong> Zero stairs near Anisabad Golamber—ideal for knee replacement &amp; stroke patients.</li>
          <li><strong>Private Care Cabins:</strong> Dedicated, sanitized rooms with female physiotherapist availability.</li>
          <li><strong>Patna Home Visits:</strong> Portable IFT, Ultrasound &amp; exercise kits brought right to your home.</li>
        </ul>
        <button type="button" class="btn btn--forest btn--full" id="tourBookBtn">Schedule Your Visit ↗</button>
      `);
      $('#tourBookBtn')?.addEventListener('click', () => {
        closeModal();
        scrollToBooking();
      });
    });
  }

  const openStoryModalBtn = $('#openStoryModalBtn');
  if (openStoryModalBtn) {
    openStoryModalBtn.addEventListener('click', () => {
      openModal(`
        <span class="pill pill--stone">+ Featured Patna Patient Story</span>
        <h3 id="modalTitle" style="font-family:var(--font-serif);font-size:2rem;margin:.7rem 0 .4rem;">"Back On The Cricket Pitch 5 Months After My ACL Tear"</h3>
        <p style="font-size:.84rem;font-weight:700;color:var(--forest-800);margin:0 0 .9rem;">Aman Kumar Verma • Gardanibagh, Patna • Sports Injury Rehab</p>
        <p style="color:var(--ink-700);">
          "After my ACL reconstruction surgery, I could barely bend my knee past 45 degrees and worried I wouldn't play again. Dr. Vikramaditya Singh created a structured 15-session milestone chart—from swelling reduction and quad activation to agility ladders. The Anisabad clinic's rehab bay and constant encouragement got me sprinting confidently again."
        </p>
        <div style="background:var(--bg-cream);padding:.9rem 1rem;border-radius:12px;margin:1rem 0 1.25rem;font-size:.86rem;">
          <strong>Program Completed:</strong> 15-Session Ortho &amp; Post-Op Rehab + Sports Agility Return Protocol
        </div>
        <button type="button" class="btn btn--lime btn--full" id="storyBookBtn">Book Sports Rehab Assessment ↗</button>
      `);
      $('#storyBookBtn')?.addEventListener('click', () => {
        closeModal();
        preselectBooking({
          treatment: 'Sports Injury Rehabilitation',
          doctor: 'Dr. Vikramaditya Singh (PT)',
          packageName: '15-Session Ortho & Post-Op'
        });
      });
    });
  }

  // 8. Testimonials Highlight Controls
  const tCards = $$('#testimonialsFan .t-card');
  const prevTestimonialBtn = $('#prevTestimonialBtn');
  const nextTestimonialBtn = $('#nextTestimonialBtn');
  const testimonialStatus = $('#testimonialStatus');
  let highlightedIdx = 2;

  function highlightTestimonial(idx) {
    highlightedIdx = (idx + tCards.length) % tCards.length;
    tCards.forEach((card, i) => {
      card.classList.toggle('is-highlighted', i === highlightedIdx);
      if (i === highlightedIdx && window.innerWidth <= 680) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
    if (testimonialStatus) {
      testimonialStatus.textContent = `Review ${highlightedIdx + 1} of ${tCards.length} • Verified Patna Patients`;
    }
  }

  prevTestimonialBtn?.addEventListener('click', () => highlightTestimonial(highlightedIdx - 1));
  nextTestimonialBtn?.addEventListener('click', () => highlightTestimonial(highlightedIdx + 1));

  // 9. Supabase Backend Client & Online Appointment / Inquiry System
  const SUPABASE_URL = 'https://vlwzelduoyzgftganrvz.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_YlKBd-QfbpZpv5XBfPnqMw_KfuZsM9F';
  const supabaseClient = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

  async function insertToSupabase(table, payload) {
    if (supabaseClient) {
      const { error } = await supabaseClient.from(table).insert([payload]);
      if (error) throw new Error(error.message || 'Database insert failed');
      return;
    }

    // Fallback direct PostgREST insert using publishable key in apikey header
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText || `HTTP ${res.status}`);
    }
  }

  // Panel Tab Switcher (Book Rehab Slot vs General Inquiry / Callback)
  const panelTabs = $$('[data-panel-tab]');
  const bookingTabPanel = $('#bookingTabPanel');
  const inquiryTabPanel = $('#inquiryTabPanel');

  function switchPanelTab(tabName) {
    panelTabs.forEach(tab => {
      const active = tab.dataset.panelTab === tabName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (bookingTabPanel) bookingTabPanel.hidden = tabName !== 'booking';
    if (inquiryTabPanel) inquiryTabPanel.hidden = tabName !== 'inquiry';
  }

  panelTabs.forEach(tab => {
    tab.addEventListener('click', () => switchPanelTab(tab.dataset.panelTab));
  });

  const appointmentForm = $('#appointmentForm');
  const bookingFormContainer = $('#bookingFormContainer');
  const confirmationPass = $('#confirmationPass');
  const passDetails = $('#passDetails');
  const formError = $('#formError');
  const submitBookingBtn = $('#submitBookingBtn');
  const appointmentDate = $('#appointmentDate');
  const treatmentSelect = $('#treatmentSelect');
  const packageSelect = $('#packageSelect');
  const doctorSelect = $('#doctorSelect');
  const slotButtons = $$('#slotGrid .slot-btn');
  const selectedSlotInput = $('#selectedSlotInput');
  const homeAddressGroup = $('#homeAddressGroup');
  const homeAddressInput = $('#homeAddress');
  const myBookingsBtn = $('#myBookingsBtn');
  const bookingCountBadge = $('#bookingCountBadge');

  // Set default date to today (prevent past dates)
  if (appointmentDate) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    appointmentDate.min = todayStr;
    appointmentDate.value = todayStr;
  }

  // Slot selection
  slotButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      slotButtons.forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (selectedSlotInput) selectedSlotInput.value = btn.dataset.slot;
    });
  });

  // Toggle Home Address input when Home Visit radio is selected
  $$('input[name="visitMode"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const isHome = radio.value.includes('Home Visit') && radio.checked;
      if (homeAddressGroup) homeAddressGroup.hidden = !isHome;
      if (homeAddressInput) homeAddressInput.required = isHome;
    });
  });

  function scrollToBooking() {
    const el = $('#contact-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function preselectBooking({ treatment, packageName, doctor, visitMode } = {}) {
    switchPanelTab('booking');
    // Restore form view if confirmation pass was showing
    if (bookingFormContainer && confirmationPass) {
      bookingFormContainer.hidden = false;
      confirmationPass.hidden = true;
    }

    if (treatment && treatmentSelect) treatmentSelect.value = treatment;
    if (packageName && packageSelect) packageSelect.value = packageName;
    if (doctor && doctorSelect) doctorSelect.value = doctor;
    if (visitMode) {
      const targetRadio = $(`input[name="visitMode"][value="${visitMode}"]`);
      if (targetRadio) {
        targetRadio.checked = true;
        targetRadio.dispatchEvent(new Event('change'));
      }
    }
    scrollToBooking();
    setTimeout(() => $('#patientName')?.focus({ preventScroll: true }), 450);
  }

  // LocalStorage persistence for realistic client-side booking state
  const STORAGE_KEY = 'pranamotion_anisabad_bookings_v1';

  function getBookings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveBooking(booking) {
    const list = getBookings();
    list.unshift(booking);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage quota issues
    }
    refreshBookingBadge();
  }

  function refreshBookingBadge() {
    const list = getBookings();
    if (!myBookingsBtn || !bookingCountBadge) return;
    bookingCountBadge.textContent = String(list.length);
    myBookingsBtn.hidden = list.length === 0;
  }

  refreshBookingBadge();

  if (myBookingsBtn) {
    myBookingsBtn.addEventListener('click', () => {
      const bookings = getBookings();
      openModal(`
        <span class="pill pill--stone">+ Saved Appointments</span>
        <h3 id="modalTitle" style="font-family:var(--font-serif);font-size:1.95rem;margin:.7rem 0 .3rem;">Your PranaMotion Bookings</h3>
        <p style="font-size:.86rem;color:var(--ink-700);margin:0;">Anisabad Golamber, Patna Clinic &amp; Home Visits</p>
        <div>
          ${bookings.length === 0
            ? '<p style="margin-top:1rem;">No bookings saved on this device yet.</p>'
            : bookings.map(b => `
              <div class="saved-booking-item">
                <div>
                  <strong style="color:var(--forest-900);">${b.id} • ${b.treatment}</strong>
                  <div style="font-size:.82rem;color:var(--ink-700);">${b.date} at ${b.timeSlot} (${b.visitMode})</div>
                  <div style="font-size:.78rem;color:var(--ink-500);">${b.doctor} • ${b.packageName}</div>
                </div>
                <button type="button" class="btn btn--outline-forest btn--sm" data-cancel-id="${b.id}">Remove</button>
              </div>
            `).join('')
          }
        </div>
      `);

      $$('[data-cancel-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const updated = getBookings().filter(b => b.id !== btn.dataset.cancelId);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          refreshBookingBadge();
          myBookingsBtn.click();
        });
      });
    });
  }

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (formError) formError.hidden = true;

      const formData = new FormData(appointmentForm);
      const patientName = String(formData.get('patientName') || '').trim();
      const phone = String(formData.get('phone') || '').trim();
      const digits = phone.replace(/\D/g, '');
      const date = String(formData.get('date') || '').trim();
      const visitMode = String(formData.get('visitMode') || 'Clinic Visit (Anisabad)');
      const homeAddress = String(formData.get('homeAddress') || '').trim();
      const painNotes = String(formData.get('notes') || '').trim();

      let errorMsg = '';
      if (patientName.length < 2) {
        errorMsg = 'Please enter the patient\'s full name.';
      } else if (digits.length < 10) {
        errorMsg = 'Please enter a valid 10-digit Indian mobile number.';
      } else if (!date) {
        errorMsg = 'Please choose your preferred appointment date.';
      } else if (visitMode.includes('Home Visit') && homeAddress.length < 5) {
        errorMsg = 'Please enter your Patna locality or home address for the home visit.';
      }

      if (errorMsg) {
        if (formError) {
          formError.textContent = errorMsg;
          formError.hidden = false;
        }
        return;
      }

      const booking = {
        id: `PM-PAT-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName,
        phone,
        visitMode,
        treatment: String(formData.get('treatment')),
        packageName: String(formData.get('package')),
        doctor: String(formData.get('doctor')),
        date,
        timeSlot: String(formData.get('timeSlot') || '09:30 AM'),
        homeAddress
      };

      const origBtnHtml = submitBookingBtn ? submitBookingBtn.innerHTML : '';
      if (submitBookingBtn) {
        submitBookingBtn.disabled = true;
        submitBookingBtn.textContent = 'Saving Booking...';
      }

      try {
        await insertToSupabase('appointments', {
          booking_code: booking.id,
          visit_mode: booking.visitMode,
          treatment: booking.treatment,
          package_name: booking.packageName,
          preferred_doctor: booking.doctor,
          appointment_date: booking.date,
          time_slot: booking.timeSlot,
          patient_name: booking.patientName,
          patient_phone: booking.phone,
          home_address: booking.homeAddress || null,
          pain_notes: painNotes || null,
          status: 'confirmed',
          source: 'website'
        });
      } catch (err) {
        if (formError) {
          formError.textContent = `Could not save booking to clinic server (${err.message}). Please try again or call +91 98354 72110.`;
          formError.hidden = false;
        }
        if (submitBookingBtn) {
          submitBookingBtn.disabled = false;
          submitBookingBtn.innerHTML = origBtnHtml;
        }
        return;
      }

      if (submitBookingBtn) {
        submitBookingBtn.disabled = false;
        submitBookingBtn.innerHTML = origBtnHtml;
      }

      saveBooking(booking);

      if (passDetails) {
        passDetails.innerHTML = `
          <div><strong>Booking ID</strong><span>${booking.id}</span></div>
          <div><strong>Patient Name</strong><span>${escapeHtml(booking.patientName)}</span></div>
          <div><strong>Date &amp; Slot</strong><span>${booking.date} • ${booking.timeSlot}</span></div>
          <div><strong>Mode</strong><span>${escapeHtml(booking.visitMode)}</span></div>
          <div><strong>Treatment</strong><span>${escapeHtml(booking.treatment)}</span></div>
          <div><strong>Specialist</strong><span>${escapeHtml(booking.doctor)}</span></div>
          <div><strong>Selected Plan</strong><span>${escapeHtml(booking.packageName)}</span></div>
          <div><strong>Location</strong><span>${booking.visitMode.includes('Home') ? escapeHtml(booking.homeAddress) : 'Shanti Complex, Anisabad Golamber'}</span></div>
        `;
      }

      if (bookingFormContainer && confirmationPass) {
        bookingFormContainer.hidden = true;
        confirmationPass.hidden = false;
      }
    });
  }

  // General Inquiry / Callback Form Handler
  const inquiryForm = $('#inquiryForm');
  const inquiryFormContainer = $('#inquiryFormContainer');
  const inquiryConfirmationPass = $('#inquiryConfirmationPass');
  const inquiryPassDetails = $('#inquiryPassDetails');
  const inquiryFormError = $('#inquiryFormError');
  const submitInquiryBtn = $('#submitInquiryBtn');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (inquiryFormError) inquiryFormError.hidden = true;

      const fd = new FormData(inquiryForm);
      const fullName = String(fd.get('fullName') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const digits = phone.replace(/\D/g, '');
      const email = String(fd.get('email') || '').trim();
      const locality = String(fd.get('locality') || '').trim();
      const inquiryTopic = String(fd.get('inquiryTopic') || 'Treatment & Recovery Advice');
      const message = String(fd.get('message') || '').trim();

      let errMsg = '';
      if (fullName.length < 2) {
        errMsg = 'Please enter your full name.';
      } else if (digits.length < 10) {
        errMsg = 'Please enter a valid 10-digit mobile number.';
      } else if (message.length < 3) {
        errMsg = 'Please enter a brief question or message.';
      }

      if (errMsg) {
        if (inquiryFormError) {
          inquiryFormError.textContent = errMsg;
          inquiryFormError.hidden = false;
        }
        return;
      }

      const inquiryCode = `INQ-PAT-${Math.floor(1000 + Math.random() * 9000)}`;
      const origHtml = submitInquiryBtn ? submitInquiryBtn.innerHTML : '';
      if (submitInquiryBtn) {
        submitInquiryBtn.disabled = true;
        submitInquiryBtn.textContent = 'Sending Inquiry...';
      }

      try {
        await insertToSupabase('inquiries', {
          inquiry_code: inquiryCode,
          full_name: fullName,
          phone,
          email: email || null,
          locality: locality || null,
          inquiry_topic: inquiryTopic,
          message,
          status: 'new',
          source: 'website'
        });
      } catch (err) {
        if (inquiryFormError) {
          inquiryFormError.textContent = `Could not submit inquiry (${err.message}). Please try again or call +91 98354 72110.`;
          inquiryFormError.hidden = false;
        }
        if (submitInquiryBtn) {
          submitInquiryBtn.disabled = false;
          submitInquiryBtn.innerHTML = origHtml;
        }
        return;
      }

      if (submitInquiryBtn) {
        submitInquiryBtn.disabled = false;
        submitInquiryBtn.innerHTML = origHtml;
      }

      if (inquiryPassDetails) {
        inquiryPassDetails.innerHTML = `
          <div><strong>Inquiry ID</strong><span>${inquiryCode}</span></div>
          <div><strong>Name</strong><span>${escapeHtml(fullName)}</span></div>
          <div><strong>Phone</strong><span>${escapeHtml(phone)}</span></div>
          <div><strong>Topic</strong><span>${escapeHtml(inquiryTopic)}</span></div>
        `;
      }

      if (inquiryFormContainer && inquiryConfirmationPass) {
        inquiryFormContainer.hidden = true;
        inquiryConfirmationPass.hidden = false;
      }
    });
  }

  $('#sendAnotherInquiryBtn')?.addEventListener('click', () => {
    if (inquiryFormContainer && inquiryConfirmationPass && inquiryForm) {
      inquiryForm.reset();
      inquiryConfirmationPass.hidden = true;
      inquiryFormContainer.hidden = false;
    }
  });

  $('#bookAnotherBtn')?.addEventListener('click', () => {
    if (bookingFormContainer && confirmationPass && appointmentForm) {
      appointmentForm.reset();
      if (appointmentDate && appointmentDate.min) appointmentDate.value = appointmentDate.min;
      if (homeAddressGroup) homeAddressGroup.hidden = true;
      confirmationPass.hidden = true;
      bookingFormContainer.hidden = false;
    }
  });

  $('#printSlipBtn')?.addEventListener('click', () => window.print());

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  // 10. Scroll Reveal Animation
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }
})();

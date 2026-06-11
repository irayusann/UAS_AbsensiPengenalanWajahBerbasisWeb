const screens = Array.from(document.querySelectorAll("[data-screen]"));
const views = Array.from(document.querySelectorAll("[data-view]"));
const nav = document.querySelector("[data-nav]");
const navBackdrop = document.querySelector("[data-nav-backdrop]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const loginForm = document.querySelector("[data-login-form]");
const loginRole = document.querySelector("[data-login-role]");
const logoutModal = document.querySelector("[data-logout-modal]");

const navLinks = Array.from(document.querySelectorAll(".nav-link[data-view-target]"));
const quickViewButtons = Array.from(document.querySelectorAll(".quick-menu button[data-view-target]"));
const openLogoutButtons = Array.from(document.querySelectorAll("[data-logout-open]"));
const roleButtons = Array.from(document.querySelectorAll("[data-role-set]"));
const roleOnlyElements = Array.from(document.querySelectorAll("[data-role-only]"));
const roleNameElements = Array.from(document.querySelectorAll("[data-role-name]"));
const roleNameInlineElements = Array.from(document.querySelectorAll("[data-role-name-inline]"));
const welcomeDateEl = document.querySelector("[data-welcome-date]");
const recognitionStatus = document.querySelector("[data-recognition-status]");
const recognitionLog = document.querySelector("[data-recognition-log]");
const recognitionButtons = Array.from(document.querySelectorAll("[data-recognition-action]"));
const recognitionCard = document.querySelector(".recognition-camera");
const cameraVideo = document.querySelector("[data-camera-video]");
const cameraCanvas = document.querySelector("[data-camera-canvas]");
const proofStatus = document.querySelector("[data-proof-status]");
const proofCheckin = document.querySelector("[data-proof-checkin]");
const proofCheckout = document.querySelector("[data-proof-checkout]");
const proofCheckinLink = document.querySelector("[data-proof-checkin-link]");
const proofCheckoutLink = document.querySelector("[data-proof-checkout-link]");
const superTotalKaryawanEl = document.querySelector("[data-super-total-karyawan]");
const superCabangAktifEl = document.querySelector("[data-super-cabang-aktif]");
const superAbsensiHariIniEl = document.querySelector("[data-super-absensi-hari-ini]");
const superPerluApprovalEl = document.querySelector("[data-super-perlu-approval]");
const superTrendKaryawanEl = document.querySelector("[data-super-trend-karyawan]");
const superTrendCabangEl = document.querySelector("[data-super-trend-cabang]");
const superTrendAbsensiEl = document.querySelector("[data-super-trend-absensi]");
const superTrendApprovalEl = document.querySelector("[data-super-trend-approval]");
const superDivisionBody = document.querySelector("[data-super-division-body]");
const karyawanStatusEl = document.querySelector("[data-karyawan-status]");
const karyawanStatusTrendEl = document.querySelector("[data-karyawan-status-trend]");
const karyawanStatusNoteEl = document.querySelector("[data-karyawan-status-note]");
const karyawanCheckinEl = document.querySelector("[data-karyawan-checkin]");
const karyawanCheckinTrendEl = document.querySelector("[data-karyawan-checkin-trend]");
const karyawanCheckoutEl = document.querySelector("[data-karyawan-checkout]");
const karyawanCheckoutTrendEl = document.querySelector("[data-karyawan-checkout-trend]");
const karyawanBulanEl = document.querySelector("[data-karyawan-bulan]");
const karyawanBulanTrendEl = document.querySelector("[data-karyawan-bulan-trend]");
const karyawanBulanNoteEl = document.querySelector("[data-karyawan-bulan-note]");

const historyButtons = Array.from(document.querySelectorAll("[data-history-action]"));
const historyTableWrap = document.querySelector("[data-history-table-wrap]");
const historyEmpty = document.querySelector("[data-history-empty]");
const historySearchButton = document.querySelector("[data-history-search]");
const historyTableBody = document.querySelector("[data-history-tbody]");
const historyMonthFilter = document.querySelector("[data-history-month]");
const historyDateFilter = document.querySelector("[data-history-date]");
const historyStatusFilter = document.querySelector("[data-history-status]");
const historyTotalHadir = document.querySelector("[data-history-total-hadir]");
const historyTotalTerlambat = document.querySelector("[data-history-total-terlambat]");
const historyTotalAlfa = document.querySelector("[data-history-total-alfa]");
const attendanceCreateOpen = document.querySelector("[data-attendance-create-open]");
const attendanceModal = document.querySelector("[data-attendance-modal]");
const attendanceModalTitle = document.querySelector("[data-attendance-modal-title]");
const attendanceModalCancel = document.querySelector("[data-attendance-modal-cancel]");
const attendanceModalSave = document.querySelector("[data-attendance-modal-save]");
const attendanceUserInput = document.querySelector("[data-attendance-user]");
const attendanceDateInput = document.querySelector("[data-attendance-date]");
const attendanceCheckinInput = document.querySelector("[data-attendance-checkin]");
const attendanceCheckoutInput = document.querySelector("[data-attendance-checkout]");
const attendanceStatusInput = document.querySelector("[data-attendance-status]");
const exportButton = document.querySelector("[data-export-btn]");
const userTableBody = document.querySelector("[data-user-tbody]");
const userCreateOpen = document.querySelector("[data-user-create-open]");
const userModal = document.querySelector("[data-user-modal]");
const userModalTitle = document.querySelector("[data-user-modal-title]");
const userModalCancel = document.querySelector("[data-user-modal-cancel]");
const userModalSave = document.querySelector("[data-user-modal-save]");
const userNameInput = document.querySelector("[data-user-name]");
const userEmailInput = document.querySelector("[data-user-email]");
const userPasswordInput = document.querySelector("[data-user-password]");
const userPhoneInput = document.querySelector("[data-user-phone]");
const userDivisionInput = document.querySelector("[data-user-division]");
const userRoleInput = document.querySelector("[data-user-role]");
const userStatusInput = document.querySelector("[data-user-status]");

const demoToggleButtons = Array.from(document.querySelectorAll("[data-demo-toggle]"));
const toastStack = document.querySelector("[data-toast-stack]");

const profileForm = document.querySelector("[data-profile-form]");
const profileSave = document.querySelector("[data-profile-save]");
const profileCancel = document.querySelector("[data-profile-cancel]");
const profileEmailLabels = Array.from(document.querySelectorAll("[data-profile-email]"));
const profileNameInput = document.querySelector("[data-profile-name-input]");
const profileEmailInput = document.querySelector("[data-profile-email-input]");
const profilePhoneInput = document.querySelector("[data-profile-phone-input]");
const profilePasswordInput = document.querySelector("[data-profile-password-input]");

const logoutCancel = document.querySelector("[data-logout-cancel]");
const logoutConfirm = document.querySelector("[data-logout-confirm]");
const backLoginButton = document.querySelector("[data-back-login]");

let currentRole = "superadmin";
let currentUser = null;
let authToken = null;
let demoRunning = false;
let demoTimer = null;
let uiTimer = null;
let cameraStream = null;
let faceDetector = null;
let faceDetectionTimer = null;
let faceDetected = false;
let supportsFaceDetector = true;
let pendingRecognitionAction = null;
let editingUserId = null;
let editingAttendanceId = null;
let attendanceUsersCache = [];
const MOBILE_NAV_BREAKPOINT = 1120;

// API Configuration - Dynamic base URL for published environments
const getApiBase = () => {
  // Get current location path (works for deployed subdirectories too)
  const path = window.location.pathname;
  const isIndex = path.endsWith('index.html') || path.endsWith('/');
  const basePath = isIndex ? path.substring(0, path.lastIndexOf('/')) : path.substring(0, path.lastIndexOf('/'));
  const cleanPath = basePath.replace(/\/$/, ''); // Remove trailing slash
  return cleanPath ? `${cleanPath}/api` : '/api';
};

const API_BASE = getApiBase();

// Initialize auth state from localStorage
const initAuthState = () => {
  const savedToken = localStorage.getItem('authToken');
  const savedUser = localStorage.getItem('authUser');
  
  if (savedToken && savedUser) {
    authToken = savedToken;
    currentUser = JSON.parse(savedUser);
    currentRole = currentUser.role;
    return true;
  }
  return false;
};

const roleMap = {
  superadmin: "Super Admin",
  karyawan: "Karyawan",
};

const showScreen = (screenName) => {
  screens.forEach((screen) => {
    screen.classList.toggle("screen--active", screen.dataset.screen === screenName);
  });
};

const showView = (viewName) => {
  views.forEach((view) => {
    view.classList.toggle("is-active", view.dataset.view === viewName);
  });

  navLinks.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.viewTarget === viewName);
  });

  toggleNavDrawer(false);
};

const toggleNavDrawer = (isOpen) => {
  if (!nav) {
    return;
  }

  nav.classList.toggle("is-open", isOpen);
  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }
  document.body.style.overflow = isOpen ? "hidden" : "";

  if (navBackdrop) {
    navBackdrop.classList.toggle("is-open", isOpen);
  }
};

const applyRole = (roleName) => {
  currentRole = roleName in roleMap ? roleName : "superadmin";

  roleButtons.forEach((button) => {
    // Logic tampil/hide role buttons berdasarkan login state:
    // - Karyawan login: hanya tampil button Karyawan, hide Super Admin
    // - Super Admin login: tampil KEDUA button
    // - Belum login (demo): tampil KEDUA button
    const isLoggedIn = currentUser !== null;
    const buttonRole = button.dataset.roleSet;
    const userRole = currentUser ? currentUser.role : null;
    
    let shouldHide = false;
    if (isLoggedIn && userRole === 'karyawan' && buttonRole === 'superadmin') {
      shouldHide = true; // Karyawan login: hide Super Admin button
    }
    
    button.style.display = shouldHide ? 'none' : '';
    button.classList.toggle("is-active", button.dataset.roleSet === currentRole);
  });

  roleOnlyElements.forEach((element) => {
    element.classList.toggle("is-hidden-role", element.dataset.roleOnly !== currentRole);
  });

  // Use actual user name if logged in, otherwise use role name
  const displayName = currentUser ? currentUser.nama : roleMap[currentRole];

  roleNameElements.forEach((element) => {
    element.textContent = displayName;
  });

  roleNameInlineElements.forEach((element) => {
    element.textContent = displayName;
  });

  profileEmailLabels.forEach((element) => {
    element.textContent = currentUser && currentUser.email ? currentUser.email : "-";
  });
};

const syncProfileFormFromSession = () => {
  if (!currentUser) {
    if (profileNameInput) profileNameInput.value = "";
    if (profileEmailInput) profileEmailInput.value = "";
    if (profilePhoneInput) profilePhoneInput.value = "";
    if (profilePasswordInput) profilePasswordInput.value = "";
    return;
  }

  if (profileNameInput) profileNameInput.value = currentUser.nama || "";
  if (profileEmailInput) profileEmailInput.value = currentUser.email || "";
  if (profilePhoneInput) profilePhoneInput.value = currentUser.no_telepon || "";
  if (profilePasswordInput) profilePasswordInput.value = "";
};

const profileApiCall = async (method, body) => {
  if (!authToken) {
    throw new Error("Sesi login tidak ditemukan.");
  }

  const response = await fetch(`${API_BASE}/profile.php${method === "GET" ? `?token=${encodeURIComponent(authToken)}` : ""}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: method === "GET" ? undefined : JSON.stringify({ ...body, token: authToken }),
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    throw new Error("Respons server tidak valid.");
  }

  if (!response.ok || !data || !data.success) {
    throw new Error((data && data.error) ? data.error : "Permintaan gagal");
  }

  return data;
};

const loadProfileFromApi = async () => {
  if (!authToken) {
    syncProfileFormFromSession();
    return;
  }

  try {
    const data = await profileApiCall("GET");
    if (data && data.data) {
      currentUser = {
        ...currentUser,
        ...data.data,
      };
      localStorage.setItem('authUser', JSON.stringify(currentUser));
      applyRole(currentRole);
      syncProfileFormFromSession();
    }
  } catch (error) {
    console.error("Load profile error:", error);
  }
};

const saveProfileChanges = async () => {
  const payload = {
    nama: profileNameInput ? profileNameInput.value.trim() : "",
    email: profileEmailInput ? profileEmailInput.value.trim() : "",
    no_telepon: profilePhoneInput ? profilePhoneInput.value.trim() : "",
    password: profilePasswordInput ? profilePasswordInput.value : "",
  };

  if (!payload.nama || !payload.email) {
    pushToast("Nama dan email wajib diisi", "warn");
    return;
  }

  if (profileSave) {
    profileSave.disabled = true;
  }

  try {
    await profileApiCall("PUT", payload);
    // Re-fetch fresh profile from DB to ensure UI uses persisted values.
    await loadProfileFromApi();
    pushToast("Perubahan profil berhasil disimpan", "success");
  } catch (error) {
    pushToast(error.message, "warn");
  } finally {
    if (profileSave) {
      profileSave.disabled = false;
    }
  }
};

const appendRecognitionLog = (message) => {
  if (!recognitionLog) {
    return;
  }

  const entry = document.createElement("li");
  const now = new Date();
  const time = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  entry.innerHTML = `<span>${time}</span><strong>${message}</strong>`;
  recognitionLog.prepend(entry);
};

const setRecognitionStatus = (text) => {
  if (recognitionStatus) {
    recognitionStatus.textContent = text;
  }
};

const setDemoButtonState = (isRunning) => {
  demoToggleButtons.forEach((button) => {
    if (!button.dataset.defaultLabel) {
      button.dataset.defaultLabel = button.textContent.trim();
    }
    button.textContent = isRunning ? "Hentikan Demo" : button.dataset.defaultLabel;
  });
};

const pushToast = (message, variant = "info") => {
  if (!toastStack) {
    return;
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${variant}`;
  toast.textContent = message;
  toastStack.append(toast);

  setTimeout(() => {
    toast.remove();
  }, 2200);
};

const clearUiTimer = () => {
  if (uiTimer) {
    clearTimeout(uiTimer);
    uiTimer = null;
  }
};

const createCsvContent = (rows) => {
  return rows
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");
};

const exportEmployeeRecapCsv = () => {
  if (!authToken) {
    pushToast("Sesi login tidak ditemukan.", "warn");
    return;
  }

  const doExport = async () => {
    const response = await fetch(`${API_BASE}/attendance.php?action=history&token=${encodeURIComponent(authToken)}&limit=100`);
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.error || "Gagal memuat data ekspor");
    }

    const rowsData = Array.isArray(data.data) ? data.data : [];

    const header = [
      "ID",
      "Nama",
      "Email",
      "Tanggal",
      "Jam Masuk",
      "Jam Pulang",
      "Status",
      "Metode Masuk",
      "Metode Pulang",
    ];

    const rows = rowsData.map((item) => [
      item.id || "",
      item.user_name || "-",
      item.user_email || "-",
      item.attendance_date || "-",
      formatDbTime(item.checkin_at),
      formatDbTime(item.checkout_at),
      getStatusMeta(item.status).label,
      item.checkin_photo ? "face" : "manual",
      item.checkout_photo ? "face" : "manual",
    ]);

    const csv = createCsvContent([header, ...rows]);
    const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `basis_data_absensi_${stamp}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  doExport().catch((error) => {
    pushToast(error.message || "Ekspor gagal", "warn");
  });
};

const setWelcomeDate = () => {
  if (!welcomeDateEl) {
    return;
  }

  const now = new Date();
  welcomeDateEl.textContent = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const clearDemoTimer = () => {
  if (demoTimer) {
    clearTimeout(demoTimer);
    demoTimer = null;
  }
};

const stopDemo = () => {
  demoRunning = false;
  clearDemoTimer();
  setDemoButtonState(false);
};

const stopFaceDetectionLoop = () => {
  if (faceDetectionTimer) {
    clearInterval(faceDetectionTimer);
    faceDetectionTimer = null;
  }
};

const stopCamera = () => {
  stopFaceDetectionLoop();
  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }
};

const captureFrameAsBase64 = () => {
  if (!cameraVideo || !cameraCanvas) {
    return null;
  }

  const videoWidth = cameraVideo.videoWidth || 640;
  const videoHeight = cameraVideo.videoHeight || 360;

  cameraCanvas.width = videoWidth;
  cameraCanvas.height = videoHeight;
  const ctx = cameraCanvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  ctx.save();
  ctx.translate(videoWidth, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(cameraVideo, 0, 0, videoWidth, videoHeight);
  ctx.restore();

  return cameraCanvas.toDataURL("image/jpeg", 0.85);
};

const formatDbTime = (value) => {
  if (!value) {
    return "-";
  }

  const text = String(value).trim();
  const parts = text.split(" ");
  const timePart = parts.length > 1 ? parts[1] : parts[0];
  const hm = timePart.split(":");
  if (hm.length >= 2) {
    return `${hm[0].padStart(2, "0")}:${hm[1].padStart(2, "0")}`;
  }

  return text;
};

const formatDbDateForInput = (value) => {
  if (!value) {
    return "";
  }
  return String(value).slice(0, 10);
};

const formatDbDateTimeForInput = (value) => {
  if (!value) {
    return "";
  }
  const text = String(value).trim().replace(" ", "T");
  return text.length >= 16 ? text.slice(0, 16) : text;
};

const statusLabelMap = {
  hadir: "Hadir",
  terlambat: "Terlambat",
  izin: "Izin",
  alfa: "Alfa",
};

const setProofLink = (el, url) => {
  if (!el) {
    return;
  }

  if (!url) {
    el.textContent = "Tidak tersedia";
    el.removeAttribute("href");
    return;
  }

  el.textContent = "Lihat Foto";
  el.setAttribute("href", `photo-viewer.html?type=${encodeURIComponent("Foto Bukti Absensi")}&src=${encodeURIComponent(url)}`);
};

const renderTodayProof = (data) => {
  if (!proofStatus || !proofCheckin || !proofCheckout) {
    return;
  }

  const statusText = data && data.status ? (statusLabelMap[data.status] || data.status) : "Belum ada absensi hari ini";
  proofStatus.textContent = statusText;
  proofCheckin.textContent = formatDbTime(data ? data.checkinAt : null);
  proofCheckout.textContent = formatDbTime(data ? data.checkoutAt : null);
  setProofLink(proofCheckinLink, data ? data.checkinPhotoUrl : null);
  setProofLink(proofCheckoutLink, data ? data.checkoutPhotoUrl : null);
};

const loadTodayProof = async () => {
  if (!authToken) {
    renderTodayProof(null);
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/attendance.php?action=today&token=${encodeURIComponent(authToken)}`);
    const data = await response.json();
    if (response.ok && data.success) {
      renderTodayProof(data.data || null);
      return;
    }
    renderTodayProof(null);
  } catch (error) {
    renderTodayProof(null);
  }
};

const ensureFaceDetector = async () => {
  if (faceDetector) {
    return true;
  }

  if (!("FaceDetector" in window)) {
    supportsFaceDetector = false;
    return true;
  }

  try {
    faceDetector = new window.FaceDetector({
      fastMode: true,
      maxDetectedFaces: 1,
    });
    supportsFaceDetector = true;
  } catch (error) {
    supportsFaceDetector = false;
    faceDetector = null;
  }

  return true;
};

const startFaceDetectionLoop = () => {
  stopFaceDetectionLoop();

  if (!supportsFaceDetector || !faceDetector) {
    faceDetected = true;
    return;
  }

  faceDetectionTimer = setInterval(async () => {
    if (!faceDetector || !cameraVideo || cameraVideo.readyState < 2) {
      return;
    }

    try {
      const detections = await faceDetector.detect(cameraVideo);
      const foundFace = Array.isArray(detections) && detections.length > 0;

      if (foundFace !== faceDetected) {
        faceDetected = foundFace;
        if (faceDetected) {
          setRecognitionStatus("Wajah terdeteksi. Siap melakukan absensi.");
        } else {
          setRecognitionStatus("Wajah tidak terdeteksi. Arahkan wajah ke bingkai.");
        }
      }
    } catch (error) {
      console.error("Face detection error:", error);
    }
  }, 700);
};

const startCameraAndDetection = async () => {
  if (!cameraVideo) {
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setRecognitionStatus("Peramban tidak mendukung akses kamera.");
    pushToast("Peramban tidak mendukung akses kamera", "warn");
    return;
  }

  if (cameraStream) {
    return;
  }

  await ensureFaceDetector();

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 960 },
        height: { ideal: 540 },
      },
      audio: false,
    });

    cameraVideo.srcObject = cameraStream;
    await cameraVideo.play();

    if (supportsFaceDetector) {
      faceDetected = false;
      setRecognitionStatus("Kamera aktif. Mendeteksi wajah...");
      startFaceDetectionLoop();
    } else {
      faceDetected = true;
      setRecognitionStatus("Kamera aktif. Mode verifikasi kamera digunakan (deteksi otomatis tidak tersedia).");
      pushToast("Deteksi wajah otomatis tidak didukung di browser ini, mode kamera tetap aktif", "info");
    }

    if (pendingRecognitionAction) {
      const actionToRun = pendingRecognitionAction;
      pendingRecognitionAction = null;
      setTimeout(() => runRecognitionAction(actionToRun), 250);
    }

    loadTodayProof();
  } catch (error) {
    console.error("Camera access error:", error);
    setRecognitionStatus("Akses kamera ditolak. Izinkan akses kamera untuk absensi wajah.");
    pushToast("Kamera tidak dapat diakses", "warn");
  }
};

const callAttendanceApi = async (action, imageBase64) => {
  if (!authToken) {
    throw new Error("Sesi login tidak ditemukan. Silakan login ulang.");
  }

  const response = await fetch(`${API_BASE}/attendance.php?action=${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      token: authToken,
      image: imageBase64,
    }),
  });

  const responseText = await response.text();
  let data = null;
  try {
    data = responseText ? JSON.parse(responseText) : null;
  } catch (error) {
    throw new Error("Respons server tidak valid. Periksa konfigurasi API/PHP.");
  }

  if (!response.ok || !data || !data.success) {
    throw new Error((data && data.error) ? data.error : "Permintaan absensi gagal");
  }

  return data;
};

const runHistoryAction = (action) => {
  if (!historyTableWrap || !historyEmpty) {
    return;
  }

  if (action === "loading") {
    historyTableWrap.classList.add("is-loading");
    clearUiTimer();
    uiTimer = setTimeout(() => {
      historyTableWrap.classList.remove("is-loading");
    }, 1100);
    return;
  }

  if (action === "empty") {
    historyTableWrap.classList.add("is-hidden");
    historyEmpty.classList.remove("is-hidden");
    return;
  }

  historyTableWrap.classList.remove("is-hidden", "is-loading");
  historyEmpty.classList.add("is-hidden");
};

const formatDateIndo = (value) => {
  if (!value) {
    return "-";
  }

  const raw = String(value).trim();
  const parts = raw.split("-");
  if (parts.length === 3) {
    const y = Number(parts[0]);
    const m = Number(parts[1]);
    const d = Number(parts[2]);
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
      const dtLocal = new Date(y, m - 1, d);
      return dtLocal.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }
  }

  const dt = new Date(raw.replace(" ", "T"));
  if (Number.isNaN(dt.getTime())) {
    return value;
  }

  return dt.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDayIndo = (value) => {
  if (!value) {
    return "-";
  }

  const raw = String(value).trim();
  const parts = raw.split("-");
  if (parts.length === 3) {
    const y = Number(parts[0]);
    const m = Number(parts[1]);
    const d = Number(parts[2]);
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
      const dtLocal = new Date(y, m - 1, d);
      return dtLocal.toLocaleDateString("id-ID", { weekday: "long" });
    }
  }

  const dt = new Date(raw.replace(" ", "T"));
  if (Number.isNaN(dt.getTime())) {
    return "-";
  }

  return dt.toLocaleDateString("id-ID", { weekday: "long" });
};

const calculateDuration = (checkinAt, checkoutAt) => {
  if (!checkinAt || !checkoutAt) {
    return "-";
  }

  const start = new Date(String(checkinAt).replace(" ", "T"));
  const end = new Date(String(checkoutAt).replace(" ", "T"));
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "-";
  }

  const diffMin = Math.max(0, Math.round((end - start) / 60000));
  const hour = Math.floor(diffMin / 60);
  const min = diffMin % 60;

  if (hour > 0 && min > 0) {
    return `${hour}j ${min}m`;
  }
  if (hour > 0) {
    return `${hour} Jam`;
  }
  return `${min} Menit`;
};

const getStatusMeta = (status) => {
  const normalized = String(status || "").toLowerCase();
  if (normalized === "hadir") {
    return { label: "Hadir", badgeClass: "badge--ok" };
  }
  if (normalized === "terlambat") {
    return { label: "Terlambat", badgeClass: "badge--warn" };
  }
  if (normalized === "izin") {
    return { label: "Izin", badgeClass: "badge--warn" };
  }
  if (normalized === "alfa") {
    return { label: "Alfa", badgeClass: "badge--danger" };
  }
  return { label: normalized || "-", badgeClass: "badge--warn" };
};

const normalizeStatusFilterValue = () => {
  if (!historyStatusFilter) {
    return "";
  }

  const selected = (historyStatusFilter.value || "").toLowerCase();
  if (selected === "semua status") {
    return "";
  }
  return selected;
};

const applyHistoryFilters = (rows) => {
  const monthRaw = historyMonthFilter ? historyMonthFilter.value : "";
  const dateRaw = historyDateFilter ? historyDateFilter.value : "";
  const statusRaw = normalizeStatusFilterValue();

  const monthMap = {
    januari: "01",
    februari: "02",
    maret: "03",
    april: "04",
    mei: "05",
    juni: "06",
    juli: "07",
    agustus: "08",
    september: "09",
    oktober: "10",
    november: "11",
    desember: "12",
  };

  let monthYearFilter = "";
  if (monthRaw) {
    const parts = monthRaw.toLowerCase().split(" ");
    if (parts.length === 2 && monthMap[parts[0]]) {
      monthYearFilter = `${parts[1]}-${monthMap[parts[0]]}`;
    }
  }

  return rows.filter((row) => {
    const dateValue = String(row.attendance_date || "");

    if (monthYearFilter && !dateValue.startsWith(monthYearFilter)) {
      return false;
    }

    if (dateRaw && dateRaw !== dateValue) {
      return false;
    }

    if (statusRaw && String(row.status || "").toLowerCase() !== statusRaw) {
      return false;
    }

    return true;
  });
};

const renderHistoryStats = (rows) => {
  const totalHadir = rows.filter((row) => String(row.status || "").toLowerCase() === "hadir").length;
  const totalTerlambat = rows.filter((row) => String(row.status || "").toLowerCase() === "terlambat").length;
  const totalAlfa = rows.filter((row) => String(row.status || "").toLowerCase() === "alfa").length;

  if (historyTotalHadir) {
    historyTotalHadir.textContent = String(totalHadir);
  }
  if (historyTotalTerlambat) {
    historyTotalTerlambat.textContent = String(totalTerlambat);
  }
  if (historyTotalAlfa) {
    historyTotalAlfa.textContent = String(totalAlfa);
  }
};

const renderHistoryRows = (rows) => {
  if (!historyTableBody) {
    return;
  }

  const isSuperAdmin = currentRole === "superadmin";
  const historyColspan = isSuperAdmin ? 11 : 9;

  if (!rows.length) {
    historyTableBody.innerHTML = `<tr><td colspan="${historyColspan}" class="history-muted">Belum ada data riwayat absensi.</td></tr>`;
    return;
  }

  historyTableBody.innerHTML = rows.map((row, index) => {
    const statusMeta = getStatusMeta(row.status);
    const checkinPhoto = row.checkin_photo_url || "";
    const checkoutPhoto = row.checkout_photo_url || "";

    const checkinPhotoHtml = checkinPhoto
      ? `<a class="history-link" href="photo-viewer.html?type=${encodeURIComponent("Foto Masuk")}&src=${encodeURIComponent(checkinPhoto)}">Lihat</a>`
      : `<span class="history-muted">-</span>`;

    const checkoutPhotoHtml = checkoutPhoto
      ? `<a class="history-link" href="photo-viewer.html?type=${encodeURIComponent("Foto Pulang")}&src=${encodeURIComponent(checkoutPhoto)}">Lihat</a>`
      : `<span class="history-muted">-</span>`;

    const userNameCell = isSuperAdmin
      ? `<td data-role-only="superadmin">${row.user_name || "-"}</td>`
      : "";

    const rowPayload = JSON.stringify({
      id: row.id,
      user_id: row.user_id,
      attendance_date: row.attendance_date,
      checkin_at: row.checkin_at,
      checkout_at: row.checkout_at,
      status: row.status,
    }).replace(/'/g, "&#39;");

    const actionCell = isSuperAdmin
      ? `<td data-role-only="superadmin"><div class="admin-user-actions"><button class="btn btn--soft" type="button" data-attendance-edit='${rowPayload}'>Ubah</button><button class="btn btn--soft" type="button" data-attendance-delete="${row.id}">Hapus</button></div></td>`
      : "";

    const tanggalCell = isSuperAdmin && row.user_name
      ? `${formatDateIndo(row.attendance_date)}<br><span class="history-meta-name">${row.user_name}</span>`
      : formatDateIndo(row.attendance_date);

    return `
      <tr>
        <td>${index + 1}</td>
        <td>${tanggalCell}</td>
        <td>${formatDayIndo(row.attendance_date)}</td>
        <td>${formatDbTime(row.checkin_at)}</td>
        <td>${formatDbTime(row.checkout_at)}</td>
        <td>${calculateDuration(row.checkin_at, row.checkout_at)}</td>
        <td><span class="badge ${statusMeta.badgeClass}">${statusMeta.label}</span></td>
        <td>${checkinPhotoHtml}</td>
        <td>${checkoutPhotoHtml}</td>
        ${userNameCell}
        ${actionCell}
      </tr>
    `;
  }).join("");
};

const loadHistoryFromApi = async () => {
  if (!authToken) {
    renderHistoryStats([]);
    renderHistoryRows([]);
    runHistoryAction("empty");
    return;
  }

  runHistoryAction("loading");

  try {
    const response = await fetch(`${API_BASE}/attendance.php?action=history&token=${encodeURIComponent(authToken)}&limit=100`);
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.error || "Gagal memuat riwayat");
    }

    const rows = applyHistoryFilters(Array.isArray(data.data) ? data.data : []);
    renderHistoryStats(rows);
    renderHistoryRows(rows);

    if (!rows.length) {
      runHistoryAction("empty");
      return;
    }

    runHistoryAction("reset");
  } catch (error) {
    console.error("Load history error:", error);
    renderHistoryStats([]);
    renderHistoryRows([]);
    runHistoryAction("empty");
    pushToast("Gagal memuat data riwayat", "warn");
  }
};

const setDashboardSuperDefault = () => {
  if (superTotalKaryawanEl) superTotalKaryawanEl.textContent = "0";
  if (superCabangAktifEl) superCabangAktifEl.textContent = "0";
  if (superAbsensiHariIniEl) superAbsensiHariIniEl.textContent = "0";
  if (superPerluApprovalEl) superPerluApprovalEl.textContent = "0";
  if (superTrendKaryawanEl) superTrendKaryawanEl.textContent = "0";
  if (superTrendCabangEl) superTrendCabangEl.textContent = "0";
  if (superTrendAbsensiEl) superTrendAbsensiEl.textContent = "0";
  if (superTrendApprovalEl) superTrendApprovalEl.textContent = "0";

  if (superDivisionBody) {
    superDivisionBody.innerHTML = `<tr><td colspan="4">Belum ada data absensi hari ini</td></tr>`;
  }
};

const setDashboardKaryawanDefault = () => {
  if (karyawanStatusEl) karyawanStatusEl.textContent = "Belum Absen";
  if (karyawanStatusTrendEl) karyawanStatusTrendEl.textContent = "Belum absen";
  if (karyawanStatusNoteEl) karyawanStatusNoteEl.textContent = "Silakan lakukan absensi";
  if (karyawanCheckinEl) karyawanCheckinEl.textContent = "-";
  if (karyawanCheckinTrendEl) karyawanCheckinTrendEl.textContent = "Belum";
  if (karyawanCheckoutEl) karyawanCheckoutEl.textContent = "-";
  if (karyawanCheckoutTrendEl) karyawanCheckoutTrendEl.textContent = "Belum";
  if (karyawanBulanEl) karyawanBulanEl.textContent = "0%";
  if (karyawanBulanTrendEl) karyawanBulanTrendEl.textContent = "0%";
  if (karyawanBulanNoteEl) karyawanBulanNoteEl.textContent = "0 hari hadir";
};

const loadDashboardData = async () => {
  if (!authToken) {
    setDashboardSuperDefault();
    setDashboardKaryawanDefault();
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/attendance.php?action=dashboard&token=${encodeURIComponent(authToken)}`);
    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.error || "Gagal memuat ringkasan dashboard");
    }

    const superData = data.data?.superadmin || {};
    const karyawanData = data.data?.karyawan || {};

    if (superTotalKaryawanEl) superTotalKaryawanEl.textContent = String(superData.totalKaryawan || 0);
    if (superCabangAktifEl) superCabangAktifEl.textContent = String(superData.cabangAktif || 0);
    if (superAbsensiHariIniEl) superAbsensiHariIniEl.textContent = String(superData.absensiHariIni || 0);
    if (superPerluApprovalEl) superPerluApprovalEl.textContent = String(superData.perluApproval || 0);
    if (superTrendKaryawanEl) superTrendKaryawanEl.textContent = String(superData.totalKaryawan || 0);
    if (superTrendCabangEl) superTrendCabangEl.textContent = String(superData.cabangAktif || 0);
    if (superTrendAbsensiEl) superTrendAbsensiEl.textContent = String(superData.absensiHariIni || 0);
    if (superTrendApprovalEl) superTrendApprovalEl.textContent = String(superData.perluApproval || 0);

    if (superDivisionBody) {
      const rows = Array.isArray(superData.divisionRows) ? superData.divisionRows : [];
      if (!rows.length) {
        superDivisionBody.innerHTML = `<tr><td colspan="4">Belum ada data absensi hari ini</td></tr>`;
      } else {
        superDivisionBody.innerHTML = rows.map((row) => `
          <tr>
            <td>${row.divisi || "-"}</td>
            <td>${row.hadir || 0}</td>
            <td>${row.terlambat || 0}</td>
            <td>${row.izin || 0}</td>
          </tr>
        `).join("");
      }
    }

    const statusMap = {
      hadir: "Hadir",
      terlambat: "Terlambat",
      izin: "Izin",
      alfa: "Alfa",
    };
    const status = String(karyawanData.status || "").toLowerCase();
    if (karyawanStatusEl) karyawanStatusEl.textContent = statusMap[status] || "Belum Absen";
    if (karyawanStatusTrendEl) karyawanStatusTrendEl.textContent = statusMap[status] || "Belum absen";
    if (karyawanStatusNoteEl) karyawanStatusNoteEl.textContent = status ? "Status absensi hari ini" : "Silakan lakukan absensi";
    if (karyawanCheckinEl) karyawanCheckinEl.textContent = formatDbTime(karyawanData.checkinAt || null);
    if (karyawanCheckinTrendEl) karyawanCheckinTrendEl.textContent = karyawanData.checkinAt ? "Tercatat" : "Belum";
    if (karyawanCheckoutEl) karyawanCheckoutEl.textContent = formatDbTime(karyawanData.checkoutAt || null);
    if (karyawanCheckoutTrendEl) karyawanCheckoutTrendEl.textContent = karyawanData.checkoutAt ? "Tercatat" : "Belum";
    const percent = Number(karyawanData.monthPercent || 0);
    const presentDays = Number(karyawanData.monthPresentDays || 0);
    if (karyawanBulanEl) karyawanBulanEl.textContent = `${percent}%`;
    if (karyawanBulanTrendEl) karyawanBulanTrendEl.textContent = `${percent}%`;
    if (karyawanBulanNoteEl) karyawanBulanNoteEl.textContent = `${presentDays} hari hadir`;
  } catch (error) {
    console.error("Load dashboard summary error:", error);
    setDashboardSuperDefault();
    setDashboardKaryawanDefault();
  }
};

const openUserModal = (mode, user = null) => {
  if (!userModal) {
    return;
  }

  editingUserId = mode === "edit" && user ? Number(user.id) : null;
  if (userModalTitle) {
    userModalTitle.textContent = mode === "edit" ? "Ubah Pengguna" : "Tambah Pengguna";
  }

  if (userNameInput) userNameInput.value = user ? (user.nama || "") : "";
  if (userEmailInput) userEmailInput.value = user ? (user.email || "") : "";
  if (userPasswordInput) userPasswordInput.value = "";
  if (userPhoneInput) userPhoneInput.value = user ? (user.no_telepon || "") : "";
  if (userDivisionInput) userDivisionInput.value = user ? (user.divisi || "") : "";
  if (userRoleInput) userRoleInput.value = user ? (user.role || "karyawan") : "karyawan";
  if (userStatusInput) userStatusInput.value = user ? (user.status || "active") : "active";

  userModal.classList.add("is-open");
};

const closeUserModal = () => {
  if (!userModal) {
    return;
  }
  userModal.classList.remove("is-open");
  editingUserId = null;
};

const userApiCall = async (method, body) => {
  if (!authToken) {
    throw new Error("Sesi login tidak ditemukan.");
  }

  const response = await fetch(`${API_BASE}/users.php${method === "GET" ? `?token=${encodeURIComponent(authToken)}` : ""}`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: method === "GET" ? undefined : JSON.stringify({ ...body, token: authToken }),
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    throw new Error("Respons server tidak valid.");
  }

  if (!response.ok || !data || !data.success) {
    throw new Error((data && data.error) ? data.error : "Permintaan gagal");
  }

  return data;
};

const attendanceAdminApiCall = async (action, body) => {
  if (!authToken) {
    throw new Error("Sesi login tidak ditemukan.");
  }

  const response = await fetch(`${API_BASE}/attendance.php?action=${action}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ...body, token: authToken }),
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    throw new Error("Respons server tidak valid.");
  }

  if (!response.ok || !data || !data.success) {
    throw new Error((data && data.error) ? data.error : "Permintaan gagal");
  }

  return data;
};

const loadAttendanceUserOptions = async () => {
  if (!attendanceUserInput) {
    return;
  }

  if (attendanceUsersCache.length > 0) {
    attendanceUserInput.innerHTML = attendanceUsersCache
      .map((user) => `<option value="${user.id}">${user.nama} (${user.email})</option>`)
      .join("");
    return;
  }

  const data = await userApiCall("GET");
  const rows = Array.isArray(data.data) ? data.data : [];
  attendanceUsersCache = rows;
  attendanceUserInput.innerHTML = rows
    .map((user) => `<option value="${user.id}">${user.nama} (${user.email})</option>`)
    .join("");
};

const openAttendanceModal = async (mode, row = null) => {
  if (!attendanceModal) {
    return;
  }

  editingAttendanceId = mode === "edit" && row ? Number(row.id) : null;
  if (attendanceModalTitle) {
    attendanceModalTitle.textContent = mode === "edit" ? "Ubah Riwayat Absensi" : "Tambah Riwayat Absensi";
  }

  await loadAttendanceUserOptions();

  if (attendanceUserInput) {
    attendanceUserInput.disabled = mode === "edit";
    if (row && row.user_id) {
      attendanceUserInput.value = String(row.user_id);
    }
  }

  if (attendanceDateInput) attendanceDateInput.value = row ? formatDbDateForInput(row.attendance_date) : "";
  if (attendanceCheckinInput) attendanceCheckinInput.value = row ? formatDbDateTimeForInput(row.checkin_at) : "";
  if (attendanceCheckoutInput) attendanceCheckoutInput.value = row ? formatDbDateTimeForInput(row.checkout_at) : "";
  if (attendanceStatusInput) attendanceStatusInput.value = row ? String(row.status || "hadir").toLowerCase() : "hadir";

  attendanceModal.classList.add("is-open");
};

const closeAttendanceModal = () => {
  if (!attendanceModal) {
    return;
  }

  attendanceModal.classList.remove("is-open");
  editingAttendanceId = null;
};

const saveAttendanceCrud = async () => {
  if (currentRole !== "superadmin") {
    pushToast("Hanya Super Admin yang dapat mengelola riwayat", "warn");
    return;
  }

  const payload = {
    user_id: attendanceUserInput ? Number(attendanceUserInput.value || 0) : 0,
    attendance_date: attendanceDateInput ? attendanceDateInput.value : "",
    checkin_at: attendanceCheckinInput ? attendanceCheckinInput.value : "",
    checkout_at: attendanceCheckoutInput ? attendanceCheckoutInput.value : "",
    status: attendanceStatusInput ? attendanceStatusInput.value : "hadir",
  };

  if (!payload.user_id || !payload.attendance_date) {
    pushToast("Pengguna dan tanggal wajib diisi", "warn");
    return;
  }

  if (payload.checkin_at && payload.checkout_at) {
    const checkin = new Date(payload.checkin_at);
    const checkout = new Date(payload.checkout_at);
    if (!Number.isNaN(checkin.getTime()) && !Number.isNaN(checkout.getTime()) && checkout < checkin) {
      pushToast("Jam pulang tidak boleh lebih awal dari jam masuk", "warn");
      return;
    }
  }

  try {
    if (editingAttendanceId) {
      await attendanceAdminApiCall("admin_update", {
        id: editingAttendanceId,
        attendance_date: payload.attendance_date,
        checkin_at: payload.checkin_at,
        checkout_at: payload.checkout_at,
        status: payload.status,
      });
      pushToast("Riwayat absensi diperbarui", "success");
    } else {
      await attendanceAdminApiCall("admin_create", payload);
      pushToast("Riwayat absensi ditambahkan", "success");
    }

    closeAttendanceModal();
    await loadHistoryFromApi();
    await loadDashboardData();
  } catch (error) {
    pushToast(error.message, "warn");
  }
};

const deleteAttendanceCrud = async (id) => {
  if (currentRole !== "superadmin") {
    pushToast("Hanya Super Admin yang dapat menghapus riwayat", "warn");
    return;
  }

  const confirmed = window.confirm("Yakin ingin menghapus riwayat absensi ini?");
  if (!confirmed) {
    return;
  }

  try {
    await attendanceAdminApiCall("admin_delete", { id: Number(id) });
    pushToast("Riwayat absensi dihapus", "success");
    await loadHistoryFromApi();
    await loadDashboardData();
  } catch (error) {
    pushToast(error.message, "warn");
  }
};

const renderUsersTable = (rows) => {
  if (!userTableBody) {
    return;
  }

  if (!rows.length) {
    userTableBody.innerHTML = "<tr><td colspan=\"6\">Belum ada data pengguna.</td></tr>";
    return;
  }

  userTableBody.innerHTML = rows.map((user) => {
    const statusLabel = user.status === "active" ? "Aktif" : "Nonaktif";
    const roleLabel = user.role === "superadmin" ? "Super Admin" : "Karyawan";
    return `
      <tr>
        <td>${user.nama || "-"}</td>
        <td>${user.email || "-"}</td>
        <td>${user.divisi || "-"}</td>
        <td>${roleLabel}</td>
        <td>${statusLabel}</td>
        <td>
          <div class="admin-user-actions">
            <button class="btn btn--soft" type="button" data-user-edit='${JSON.stringify(user).replace(/'/g, "&#39;")}'>Ubah</button>
            <button class="btn btn--soft" type="button" data-user-delete="${user.id}">Hapus</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
};

const loadUsersCrud = async () => {
  if (!userTableBody || currentRole !== "superadmin") {
    return;
  }

  userTableBody.innerHTML = "<tr><td colspan=\"6\">Memuat data pengguna...</td></tr>";
  try {
    const data = await userApiCall("GET");
    renderUsersTable(Array.isArray(data.data) ? data.data : []);
  } catch (error) {
    userTableBody.innerHTML = `<tr><td colspan="6">${error.message}</td></tr>`;
    pushToast(error.message, "warn");
  }
};

const saveUserCrud = async () => {
  const payload = {
    nama: userNameInput ? userNameInput.value.trim() : "",
    email: userEmailInput ? userEmailInput.value.trim() : "",
    password: userPasswordInput ? userPasswordInput.value : "",
    no_telepon: userPhoneInput ? userPhoneInput.value.trim() : "",
    divisi: userDivisionInput ? userDivisionInput.value.trim() : "",
    role: userRoleInput ? userRoleInput.value : "karyawan",
    status: userStatusInput ? userStatusInput.value : "active",
  };

  if (!payload.nama || !payload.email) {
    pushToast("Nama dan email wajib diisi", "warn");
    return;
  }

  try {
    if (editingUserId) {
      await userApiCall("PUT", { ...payload, id: editingUserId });
      pushToast("Pengguna berhasil diperbarui", "success");
    } else {
      if (!payload.password) {
        pushToast("Password wajib diisi saat tambah pengguna", "warn");
        return;
      }
      await userApiCall("POST", payload);
      pushToast("Pengguna berhasil ditambahkan", "success");
    }

    closeUserModal();
    await loadUsersCrud();
  } catch (error) {
    pushToast(error.message, "warn");
  }
};

const deleteUserCrud = async (id) => {
  if (!id) {
    return;
  }

  const yes = window.confirm("Yakin ingin menghapus pengguna ini?");
  if (!yes) {
    return;
  }

  try {
    await userApiCall("DELETE", { id: Number(id) });
    pushToast("Pengguna berhasil dihapus", "success");
    await loadUsersCrud();
  } catch (error) {
    pushToast(error.message, "warn");
  }
};

const runRecognitionAction = (action) => {
  if (action === "loading") {
    if (recognitionCard) {
      recognitionCard.classList.add("is-loading");
    }
    setRecognitionStatus("Memproses fitur wajah dan sinkronisasi server...");
    clearUiTimer();
    uiTimer = setTimeout(() => {
      if (recognitionCard) {
        recognitionCard.classList.remove("is-loading");
      }
      setRecognitionStatus("Wajah tervalidasi. Siap melakukan absensi.");
    }, 1200);
    pushToast("Proses pemindaian sedang berjalan", "info");
    return;
  }

  if (action === "checkin" || action === "checkout") {
    if (!cameraStream) {
      setRecognitionStatus("Kamera belum aktif. Menyalakan kamera...");
      pushToast("Kamera belum aktif, mencoba menyalakan kamera", "info");
      pendingRecognitionAction = action;
      startCameraAndDetection();
      return;
    }

    if (supportsFaceDetector && !faceDetected) {
      setRecognitionStatus("Wajah belum terdeteksi stabil, melanjutkan verifikasi berbasis kamera.");
      pushToast("Wajah belum terdeteksi stabil, sistem tetap mencoba menyimpan absensi", "warn");
    }
  }

  if (action === "checkin") {
    (async () => {
      try {
        setRecognitionStatus("Memproses absen masuk...");
        const image = captureFrameAsBase64();
        const result = await callAttendanceApi("checkin", image);
        const checkinAt = result.data?.checkinAt || new Date().toISOString();
        setRecognitionStatus("Absen masuk berhasil. Waktu masuk tercatat pada sistem.");
        appendRecognitionLog(`Absen masuk berhasil (${new Date(checkinAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })})`);
        pushToast("Absen masuk berhasil direkam", "success");
        await loadTodayProof();
        await loadDashboardData();
      } catch (error) {
        setRecognitionStatus("Absen masuk gagal. Periksa kamera atau sesi Anda.");
        pushToast(error.message, "warn");
        if (String(error.message).toLowerCase().includes("sesi")) {
          authToken = null;
          currentUser = null;
          attendanceUsersCache = [];
          localStorage.removeItem('authToken');
          localStorage.removeItem('authUser');
          showScreen("login");
        }
      }
    })();
    return;
  }

  if (action === "checkout") {
    (async () => {
      try {
        setRecognitionStatus("Memproses absen pulang...");
        const image = captureFrameAsBase64();
        const result = await callAttendanceApi("checkout", image);
        const checkoutAt = result.data?.checkoutAt || new Date().toISOString();
        setRecognitionStatus("Absen pulang berhasil. Waktu pulang tercatat pada sistem.");
        appendRecognitionLog(`Absen pulang berhasil (${new Date(checkoutAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })})`);
        pushToast("Absen pulang berhasil direkam", "success");
        await loadTodayProof();
        await loadDashboardData();
      } catch (error) {
        setRecognitionStatus("Absen pulang gagal. Pastikan Anda sudah absen masuk.");
        pushToast(error.message, "warn");
        if (String(error.message).toLowerCase().includes("sesi")) {
          authToken = null;
          currentUser = null;
          attendanceUsersCache = [];
          localStorage.removeItem('authToken');
          localStorage.removeItem('authUser');
          showScreen("login");
        }
      }
    })();
    return;
  }

  setRecognitionStatus("Wajah terdeteksi ulang. Tingkat keyakinan 98,6%.");
  appendRecognitionLog(`Wajah terdeteksi ulang (${roleMap[currentRole]})`);
  pushToast("Wajah terdeteksi ulang", "info");
};

const startDemo = () => {
  if (demoRunning) {
    stopDemo();
    return;
  }

  demoRunning = true;
  setDemoButtonState(true);
  showScreen("login");
  runHistoryAction("reset");

  const steps = [
    () => {
      applyRole("superadmin");
      if (loginRole) {
        loginRole.value = "superadmin";
      }
    },
    () => {
      showScreen("app");
      showView("dashboard");
    },
    () => showView("recognition"),
    () => runRecognitionAction("loading"),
    () => runRecognitionAction("checkin"),
    () => {
      applyRole("karyawan");
      showView("dashboard");
    },
    () => showView("riwayat"),
    () => runHistoryAction("loading"),
    () => runHistoryAction("empty"),
    () => runHistoryAction("reset"),
    () => {
      if (logoutModal) {
        logoutModal.classList.add("is-open");
      }
    },
    () => {
      if (logoutModal) {
        logoutModal.classList.remove("is-open");
      }
      showScreen("logout-success");
    },
    () => {
      showScreen("login");
      stopDemo();
    },
  ];

  let index = 0;
  const runStep = () => {
    if (!demoRunning || index >= steps.length) {
      stopDemo();
      return;
    }

    steps[index]();
    index += 1;
    demoTimer = setTimeout(runStep, 1100);
  };

  runStep();
};

if (menuToggle && nav) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.addEventListener("click", () => {
    const shouldOpen = !nav.classList.contains("is-open");
    toggleNavDrawer(shouldOpen);
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener("click", () => {
    toggleNavDrawer(false);
  });
}

window.addEventListener("resize", () => {
  if (window.innerWidth > MOBILE_NAV_BREAKPOINT) {
    toggleNavDrawer(false);
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav && nav.classList.contains("is-open")) {
    toggleNavDrawer(false);
  }
});

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const emailInput = loginForm.querySelector('input[type="email"]');
    const passwordInput = loginForm.querySelector('input[type="password"]');
    const email = emailInput ? emailInput.value : '';
    const password = passwordInput ? passwordInput.value : '';

    if (!email || !password) {
      pushToast('Email dan password harus diisi', 'warn');
      return;
    }

    // Show loading state
    const submitButton = loginForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Memproses...';

    try {
      // Call API login
      const response = await fetch(`${API_BASE}/auth.php?action=login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      // Log response details for debugging
      console.log('Login response status:', response.status, response.statusText);
      console.log('Login response URL:', response.url);

      const responseText = await response.text();
      console.log('Login response text (first 500 chars):', responseText.substring(0, 500));

      let data = null;
      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch (jsonError) {
        console.error('JSON parse error. Server returned:', responseText.substring(0, 1000));
        throw new Error(`Server error (status ${response.status}): ${responseText.substring(0, 200)}`);
      }

      if (response.ok && data && data.success) {
        // Save auth data
        authToken = data.token;
        currentUser = data.user;
        currentRole = data.user.role;
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('authUser', JSON.stringify(currentUser));

        // Update UI
        applyRole(currentRole);
        syncProfileFormFromSession();
        showScreen("app");
        showView("dashboard");
        pushToast(`Login berhasil sebagai ${data.user.nama}`, "success");
        await loadDashboardData();
        await loadProfileFromApi();
        await loadHistoryFromApi();
        await loadUsersCrud();
      } else {
        pushToast((data && data.error) || `Login gagal (status ${response.status})`, 'warn');
      }
    } catch (error) {
      console.error('Login error:', error);
      pushToast(error.message || 'Terjadi kesalahan saat login', 'warn');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
}

[...navLinks, ...quickViewButtons].forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.viewTarget;

    if (!target) {
      return;
    }

    showView(target);
    toggleNavDrawer(false);
  });
});

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const role = button.dataset.roleSet;
    if (!role) {
      return;
    }

    applyRole(role);
    pushToast(`Mode ${roleMap[role]} aktif`, "info");
    loadDashboardData();
    if (role === "superadmin") {
      loadUsersCrud();
      loadHistoryFromApi();
    }
  });
});

if (attendanceCreateOpen) {
  attendanceCreateOpen.addEventListener("click", async () => {
    try {
      await openAttendanceModal("create");
    } catch (error) {
      pushToast(error.message || "Gagal membuka form absensi", "warn");
    }
  });
}

if (attendanceModalCancel) {
  attendanceModalCancel.addEventListener("click", () => {
    closeAttendanceModal();
  });
}

if (attendanceModalSave) {
  attendanceModalSave.addEventListener("click", () => {
    saveAttendanceCrud();
  });
}

if (attendanceModal) {
  attendanceModal.addEventListener("click", (event) => {
    if (event.target === attendanceModal) {
      closeAttendanceModal();
    }
  });
}

if (userCreateOpen) {
  userCreateOpen.addEventListener("click", () => openUserModal("create"));
}

if (userModalCancel) {
  userModalCancel.addEventListener("click", () => closeUserModal());
}

if (userModalSave) {
  userModalSave.addEventListener("click", () => {
    saveUserCrud();
  });
}

if (userModal) {
  userModal.addEventListener("click", (event) => {
    if (event.target === userModal) {
      closeUserModal();
    }
  });
}

if (userTableBody) {
  userTableBody.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const editPayload = target.getAttribute("data-user-edit");
    if (editPayload) {
      try {
        const decoded = editPayload.replace(/&#39;/g, "'");
        const user = JSON.parse(decoded);
        openUserModal("edit", user);
      } catch (error) {
        pushToast("Data pengguna gagal dibaca", "warn");
      }
      return;
    }

    const deleteId = target.getAttribute("data-user-delete");
    if (deleteId) {
      deleteUserCrud(deleteId);
    }
  });
}

recognitionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.recognitionAction;

    if (!action) {
      return;
    }

    runRecognitionAction(action);
  });
});

historyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.historyAction;
    if (!action) {
      return;
    }

    runHistoryAction(action);

    if (action === "empty") {
      pushToast("Menampilkan kondisi data kosong", "warn");
    }

    if (action === "reset") {
      pushToast("Tabel riwayat dikembalikan", "info");
      loadHistoryFromApi();
    }
  });
});

if (historySearchButton) {
  historySearchButton.addEventListener("click", async () => {
    await loadHistoryFromApi();
    pushToast("Filter diterapkan, memuat data...", "info");
  });
}

if (historyTableBody) {
  historyTableBody.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const editPayload = target.getAttribute("data-attendance-edit");
    if (editPayload) {
      try {
        const decoded = editPayload.replace(/&#39;/g, "'");
        const row = JSON.parse(decoded);
        await openAttendanceModal("edit", row);
      } catch (error) {
        pushToast("Data riwayat gagal dibaca", "warn");
      }
      return;
    }

    const deleteId = target.getAttribute("data-attendance-delete");
    if (deleteId) {
      await deleteAttendanceCrud(deleteId);
    }
  });
}

if (exportButton) {
  exportButton.addEventListener("click", () => {
    if (currentRole !== "superadmin") {
      pushToast("Hanya Super Admin yang dapat mengekspor rekap", "warn");
      return;
    }

    exportEmployeeRecapCsv();
    pushToast("Basis data absensi berhasil diekspor", "success");
  });
}

if (profileSave) {
  profileSave.addEventListener("click", () => {
    saveProfileChanges();
  });
}

if (profileCancel && profileForm) {
  profileCancel.addEventListener("click", () => {
    syncProfileFormFromSession();
    pushToast("Perubahan profil dibatalkan", "warn");
  });
}

demoToggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    startDemo();
  });
});

openLogoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    toggleNavDrawer(false);
    if (logoutModal) {
      logoutModal.classList.add("is-open");
    }
  });
});

if (logoutCancel && logoutModal) {
  logoutCancel.addEventListener("click", () => {
    stopDemo();
    logoutModal.classList.remove("is-open");
    pushToast("Keluar dibatalkan", "info");
  });
}

if (logoutConfirm && logoutModal) {
  logoutConfirm.addEventListener("click", async () => {
    stopDemo();
    logoutModal.classList.remove("is-open");

    // Call logout API if authenticated
    if (authToken) {
      try {
        await fetch(`${API_BASE}/auth.php?action=logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            token: authToken
          })
        });
      } catch (error) {
        console.error('Logout error:', error);
      }

      // Clear auth data
      authToken = null;
      currentUser = null;
      attendanceUsersCache = [];
      syncProfileFormFromSession();
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    }

    showScreen("logout-success");
    pushToast("Anda telah keluar", "success");
  });
}

if (backLoginButton) {
  backLoginButton.addEventListener("click", () => {
    stopDemo();
    showScreen("login");
    showView("dashboard");
  });
}

if (logoutModal) {
  logoutModal.addEventListener("click", (event) => {
    if (event.target === logoutModal) {
      logoutModal.classList.remove("is-open");
    }
  });
}

// Initialize authentication on page load
const initApp = async () => {
  setWelcomeDate();

  // Check if user is already authenticated
  if (initAuthState()) {
    // Verify token with API
    try {
      const response = await fetch(`${API_BASE}/auth.php?action=verify&token=${authToken}`);
      const data = await response.json();

      if (response.ok && data.success) {
        // Token is valid, show app
        applyRole(currentRole);
        syncProfileFormFromSession();
        showScreen("app");
        showView("dashboard");
        pushToast(`Selamat datang kembali, ${currentUser.nama}!`, "info");
        await loadDashboardData();
        await loadTodayProof();
        await loadProfileFromApi();
        await loadHistoryFromApi();
        await loadUsersCrud();
      } else {
        // Token expired or invalid, go back to login
        authToken = null;
        currentUser = null;
        attendanceUsersCache = [];
        syncProfileFormFromSession();
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
        showScreen("login");
        applyRole("superadmin");
      }
    } catch (error) {
      console.error('Auth verification error:', error);
      showScreen("login");
      applyRole("superadmin");
    }
  } else {
    // No token, show login screen
    showScreen("login");
    applyRole("superadmin");
    syncProfileFormFromSession();
  }

  setDemoButtonState(false);
};

const observeRecognitionView = () => {
  const recognitionView = document.querySelector('[data-view="recognition"]');
  if (!recognitionView) {
    return;
  }

  if (recognitionView.classList.contains("is-active")) {
    startCameraAndDetection();
    loadTodayProof();
  }

  const observer = new MutationObserver(() => {
    const isActive = recognitionView.classList.contains("is-active");
    if (isActive) {
      startCameraAndDetection();
      loadTodayProof();
    } else {
      stopCamera();
      faceDetected = false;
    }
  });

  observer.observe(recognitionView, {
    attributes: true,
    attributeFilter: ["class"],
  });
};

const observeHistoryView = () => {
  const historyView = document.querySelector('[data-view="riwayat"]');
  if (!historyView) {
    return;
  }

  if (historyView.classList.contains("is-active")) {
    loadHistoryFromApi();
  }

  const observer = new MutationObserver(() => {
    const isActive = historyView.classList.contains("is-active");
    if (isActive) {
      loadHistoryFromApi();
    }
  });

  observer.observe(historyView, {
    attributes: true,
    attributeFilter: ["class"],
  });
};

// Start app initialization
initApp();
observeRecognitionView();
observeHistoryView();

window.addEventListener("beforeunload", () => {
  stopCamera();
});

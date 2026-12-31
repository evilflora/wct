/* This file use "Auto-Minify" in "Visual Studio Code" to create it's compressed version on save */

document.addEventListener("DOMContentLoaded", async function () {
	
	try {
		await WF.storage.ready;
	} catch (err) {
		WF.toast.show(err, { type: "error", timeoutMs: 0 });
		return;
	}

	WF.theme.init();
	WF.logs.AddLog("Application started");
	
	const WELCOME_SEEN_KEY = "wf_checklist_welcome_seen";
	
	const CONFIRM_STEPS = ["CLICK 4 MORE TIME", "CLICK 3 MORE TIME", "CLICK 2 MORE TIME", "CLICK 1 MORE TIME", "PROCEED TO DELETE"];
	const DELETE_CONFIRM_TIMEOUT_MS = 2000;

	const getEl = (id) => document.getElementById(id);

	const NUMBER_FORMAT = new Intl.NumberFormat();
	const formatNumber = (value) => NUMBER_FORMAT.format(Number(value) || 0);

	const sidebar											= getEl("sidebar");
	const sidebarOverlay							= getEl("sidebar-overlay");
	const sidebarToggleBtn        		= getEl("btn-sidebar-toggle");
	const syncOverlay									= getEl("sync-overlay");
	const syncKey											= getEl("sync-key");
	const syncActionBtn								= getEl("btn-sync-action");
	const syncPushBtn									= getEl("btn-sync-push");
	const syncPullBtn									= getEl("btn-sync-pull");
	const syncDisconnectBtn						= getEl("btn-sync-disconnect");
	const syncDeleteBtn								= getEl("btn-sync-delete");
	const infoOverlay									= getEl("info-overlay");
	const statsOverlay								= getEl("stats-overlay");
	const optionsOverlay							= getEl("options-overlay");
	const deleteBtn										= getEl("btn-delete-data");
	const changelogList								= getEl("info-changelog-list");
	const includeOptionsCheckbox			= getEl("opt-include-options-in-export");
	const includeSyncKeyCheckbox			= getEl("opt-include-synckey-in-export");
	const importFileInput							= getEl("import-file-input");
	const welcomeOverlay							= getEl("welcome-overlay");
	const syncKeyRevealBtn						= getEl("btn-sync-key-reveal");
	const itemListOverlay							= getEl("item-list-overlay");
	const itemListTitle								= getEl("item-list-title");
	const itemListBody								= getEl("item-list-body");
	const itemListFooter							= getEl("item-list-footer");
	const logsOverlay             		= getEl("logs-overlay");
	const importApiOverlay        		= getEl("import-api-overlay");
	const lastUpload              		= getEl("last-upload");
	const shareOverlay            		= getEl("share-overlay");
	const shareUsePlayerThemeCb   		= getEl("opt-share-use-player-theme");
	const sharePreviewImg         		= getEl("share-preview-img");
	const shareStatusText         		= getEl("share-status-text");
	const shareDownloadBtn        		= getEl("btn-share-download");

	const MERGE_TAB_PANEL_IDS = Object.freeze({
		mastery: "panel-merge-methodology",
		progression: "panel-merge-list",
	});

	let shareModulePromise = null;
	let shareViewer = null;
	let currentShareBlob = null;
	let currentShareDataUrl = "";
	let shareRenderSeq = 0;

	const filterOptionControls = resolveFilterOptionControls();
	const toggleOverlay = (overlay, show) => overlay.classList.toggle("visible", show);
	
	const tooltip = document.createElement("div");
	tooltip.id = "global-tooltip";
	tooltip.className = "global-tooltip";
	document.body.appendChild(tooltip);

	function isOffline() {
		return navigator.onLine === false;
	}

	document.addEventListener("mouseover", (event) => {
		const el = event.target.closest("[data-tooltip]");
		if (!el) return;

		const rect = el.getBoundingClientRect();
		tooltip.textContent = el.dataset.tooltip;
		tooltip.style.left = rect.right + "px";
		tooltip.style.top = (rect.top - 6) + "px";
		tooltip.style.transform = "translate(-100%, -100%)";
		tooltip.classList.add("visible");
	});

	document.addEventListener("mouseout", (event) => {
		const el = event.target.closest("[data-tooltip]");
		if (!el) return;
		if (el.contains(event.relatedTarget)) return;
		tooltip.classList.remove("visible");
	});

	getEl("btn-export").addEventListener("click", () => {
		WF.exportImport.exportToFile();
	});

	getEl("btn-import").addEventListener("click", () => {
		if (!confirm("This will replace your entire current progress with the imported file. Continue?")) return;
		importFileInput.click();
	});

	getEl("btn-import-api").addEventListener("click", () => {
		openImportApi();
	});

	function openImportApi()
	{
		renderLogs();
		toggleOverlay(importApiOverlay, true);
	}

	function closeImportApi()
	{
		toggleOverlay(importApiOverlay, false);
	}

	getEl("btn-import-api-close").addEventListener("click", closeImportApi);

	importApiOverlay.addEventListener("click", (event) => {
		if (event.target === importApiOverlay) closeImportApi();
	});

	importFileInput.addEventListener("change", async function (event) {
		const file = event.target.files[0];
		if (!file) return;

		try {
			await WF.exportImport.importFromFile(file);
			WF.undo.clear();
			WF.render.renderAll();
			WF.theme.init();
			WF.toast.show("Import successful", { type: "success" });
		} catch (err) {
			WF.logs.AddLog("Import failed", "error", err);
			WF.toast.show("Invalid file, import canceled", { type: "error" });
		} finally {
			event.target.value = "";
		}
	});

	function initWelcome() {
		if (localStorage.getItem(WELCOME_SEEN_KEY)) return;
		openWelcome();
	}

	function openSidebar() {
		sidebar.classList.add("open");
		sidebarToggleBtn.setAttribute("aria-expanded", "true");
		toggleOverlay(sidebarOverlay, true);
	}

	function closeSidebar() {
		sidebar.classList.remove("open");
		sidebarToggleBtn.setAttribute("aria-expanded", "false");
		toggleOverlay(sidebarOverlay, false);
	}

	sidebarToggleBtn.addEventListener("click", openSidebar);
	sidebarOverlay.addEventListener("click", closeSidebar);
	
	function generateRandomHash() {
		const bytes = crypto.getRandomValues(new Uint8Array(32));
		return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
	}
	
	function checkRealServer()
	{
		if (window.location.protocol === "file:") {
			WF.toast.show(`Sync only work when using web server / http server.`, { type: "error" }); 
			return false;
		}
		return true;
	}

	function applyRemoteData(remoteObj) {
		if (!remoteObj) return;
		if (remoteObj.data) WF.storage.save(remoteObj.data);
		if (remoteObj.options) WF.options.save(remoteObj.options);
		WF.undo.clear();
		WF.render.renderAll();
		WF.mastery.render();
	}

	function setHidden(el, isHidden) {
		el?.classList.toggle("hidden", Boolean(isHidden));
	}

	function bindOverlayTabs(overlay) {
		// Guard missing overlay nodes before binding delegated tab switching.
		if (!(overlay instanceof Element)) return;

		const tabsContainer = overlay.querySelector(".tabs-container") ?? overlay;
		tabsContainer.addEventListener("click", (event) => {
			const target = event?.target instanceof Element ? event.target : null;
			const tab = target?.closest(".tab");
			if (!(tab instanceof HTMLElement)) return;

			const controlledId = tab.getAttribute("aria-controls");
			if (!controlledId) return;

			overlay.querySelectorAll(".tab").forEach((t) => {
				const isSelected = t === tab;
				t.classList.toggle("active", isSelected);
				t.setAttribute("aria-selected", String(isSelected));
			});

			overlay.querySelectorAll(".panel").forEach((panel) => {
				panel.classList.toggle("active", panel.id === controlledId);
			});
		});
	}

	bindOverlayTabs(getEl("stats-overlay"));
	bindOverlayTabs(getEl("import-api-overlay"));

	function updateLastUpload()
	{
		let lastUploadValue = localStorage.getItem("wf_checklist_last_push_date") || null;
		const hasLastUpload = Boolean(lastUploadValue);

		setHidden(lastUpload, !hasLastUpload);
		if (hasLastUpload) {
			const timestamp = Number(lastUploadValue);
			const date = new Date(timestamp); lastUpload.value = Number.isFinite(timestamp) && !Number.isNaN(date.getTime()) ? date.toLocaleString() : "";
		}
	}

	function updateSyncUIState() {
		const options = WF.options.load();
		const hasStoredKey = typeof options.syncKey === "string" && options.syncKey.length === 64;

		updateLastUpload();

		const connectedControls = [syncPushBtn, syncPullBtn, syncDisconnectBtn, syncDeleteBtn];
		connectedControls.forEach((el) => setHidden(el, !hasStoredKey));
		setHidden(syncActionBtn, hasStoredKey);

		syncKey.readOnly = hasStoredKey;

		if (hasStoredKey) {
			syncKey.value = options.syncKey;
		} else {
			syncActionBtn.textContent = syncKey.value.trim().length === 64 ? "SYNC" : "CREATE";
		}
	}

	syncKey.addEventListener("input", () => {
		const options = WF.options.load();
		if (!options.syncKey) {
			if (syncKey.value.trim().length === 64) {
				syncActionBtn.textContent = "SYNC";
			} else {
				syncActionBtn.textContent = "CREATE";
			}
		}
	});

	async function withBusyButton(button, task) {
		if (button.disabled) return;
		button.disabled = true;
		button.setAttribute("aria-busy", "true");
		try { await task(); }
		finally { button.disabled = false; button.removeAttribute("aria-busy"); }
	}

	async function requireSync() {
		const sync = await WF.loadSync();
		if (!sync) WF.toast.show(`Sync module unavailable (offline, blocked CDN).`, { type: "error", key: "wf-sync-unavailable" });
		return sync;
	}

	function syncOfflineToast()
	{
		WF.toast.show(`You are offline, SYNC is disabled.`, { type: "info" });
	}

	function reportSyncError(error, fallbackMessage, actionLabel) {
		if (error.message === "CLIENT_RATE_LIMITED" || error.message === "RATE_LIMITED") {
			WF.toast.show(`You are being rate limited, maximum 1 ${actionLabel} per 10 seconds.`, { timeoutMs: 3000, type: "info" });
			return;
		} else if (error.message === "PAYLOAD_TOO_LARGE") {
			WF.toast.show(`Your save is too large to be synced (250 KB limit).`, { type: "error" });
			return;
		} else if (error.message === "INFO_OFFLINE") {
			syncOfflineToast();
			return;
		}
		WF.toast.show(fallbackMessage, { type: "error" });
		WF.logs.AddLog(fallbackMessage, "error")
	}

	syncActionBtn.addEventListener("click", () => withBusyButton(syncActionBtn, async () => {
		if (!checkRealServer()) return;
		if (isOffline()) { syncOfflineToast(); return; }
		const inputVal = syncKey.value.trim();

		if (inputVal.length === 64) {
			const options = WF.options.load();
			WF.options.save({ ...options, syncKey: inputVal });
			updateSyncUIState();
			WF.toast.show(`Successfully connected. Use DOWNLOAD or UPLOAD to transfer data.`, { type: "success" });
			return;
		}

		const sync = await requireSync();
		if (!sync) return;

		const newHash = generateRandomHash();
		try {
			await sync.pushData(newHash, { force: true });
			WF.options.save({ ...WF.options.load(), syncKey: newHash });
			syncKey.value = newHash;
			WF.toast.show(`Successfully connected.`, { type: "success" });
		} catch (err) {
			syncKey.value = "";
			reportSyncError(err, `Failed to connect. Please try again.`, "CREATE");
		}
		updateSyncUIState();
	}));

	syncPullBtn.addEventListener("click", () => withBusyButton(syncPullBtn, async () => {
    if (!checkRealServer()) return;
		if (isOffline()) { syncOfflineToast(); return; }
    const options = WF.options.load();
    if (!options.syncKey) return;

    const sync = await requireSync();
    if (!sync) return;

    const executePull = async (force = false) => {
      try {
        const remoteObj = await sync.pullData(options.syncKey, { force });
        if (remoteObj) {
          applyRemoteData(remoteObj);
          WF.toast.show(`Successfully downloaded cloud data.`, { type: "success" });
        } else {
          WF.toast.show(`No remote data found.`, { type: "error" });
        }
      } catch (err) {
        if (err.message === "PAYLOAD_VERSION_HIGHER") {
          const confirmed = window.confirm(
            `Cloud version is saved from a higher version number than local; you may lose data if you reupload this edited save.\n\nDo you still want to force download this data?`
          );
          if (confirmed) {
            await executePull(true);
            return;
          } else {
						reportSyncError(err, `Download canceled by the user, cloud version has a higher version number than local.`, "DOWNLOAD");
						return;
					}
        }
        reportSyncError(err, `Failed to download cloud data.`, "DOWNLOAD");
      }
    };

    await executePull(false);
  }));

	syncPushBtn.addEventListener("click", () => withBusyButton(syncPushBtn, async () => {
    if (!checkRealServer()) return;
		if (isOffline()) { syncOfflineToast(); return; }
    const options = WF.options.load();
    if (!options.syncKey) return;

    const sync = await requireSync();
    if (!sync) return;

    const executePush = async (force = false) => {
      try {
        await sync.pushData(options.syncKey, { force });
				updateLastUpload();
        WF.toast.show(`Data successfully sent.`, { type: "success" });
      } catch (err) {
        if (err.message === "PAYLOAD_VERSION_HIGHER") {
          const confirmed = window.confirm(
            `Cloud version is saved from a higher version number than local; you may lose data if you reupload this edited save.\n\nDo you still want to force upload and overwrite this data?`
          );
          if (confirmed) {
            await executePush(true);
            return;
          } else {
            reportSyncError(err, `Upload canceled by the user, cloud version has a higher version number than local.`, "UPLOAD");
            return;
          }
        }
        if (err.message === "REMOTE_AHEAD") {
          if (!confirm("The cloud save was modified on another device after your last sync.\n\nOverwrite it with THIS device's data? The other device's changes will be lost.")) return;
          try {
            await sync.pushData(options.syncKey, { force: true });
            WF.toast.show(`Cloud data overwritten.`, { type: "success" });
						updateLastUpload();
          } catch (forcedErr) {
            reportSyncError(forcedErr, `Failed to send data.`, "UPLOAD");
          }
          return;
        }
        reportSyncError(err, `Failed to send data.`, "UPLOAD");
      }
    };

    await executePush(false);
  }));

	syncDisconnectBtn.addEventListener("click", () => {
		let msgLabel = "Are you sure you want to disconnect? The key will be lost if it is not manually saved.";
		if (!confirm(msgLabel)) return;

		const updatedOptions = { ...WF.options.load() };
		delete updatedOptions.syncKey;
		WF.options.save(updatedOptions);

		syncKey.value = "";
		updateSyncUIState();
		msgLabel = "Disconnected, key removed. Local data preserved.";
		WF.toast.show(msgLabel, { type: "success" });
		WF.logs.AddLog(msgLabel)
	});

	syncDeleteBtn.addEventListener("click", () => withBusyButton(syncDeleteBtn, async () => {
		if (!checkRealServer()) return;
		if (isOffline()) { syncOfflineToast(); return; }
		const options = WF.options.load();
		const currentKey = options.syncKey;
		let msgLabel = "Are you sure you want to remove this key and delete all cloud data?";

		if (!currentKey) return;
		if (!confirm(msgLabel)) return;

		const sync = await requireSync();
		if (!sync) return;

		try {
			await sync.deleteRemoteData(currentKey);

			const updatedOptions = { ...WF.options.load() };
			delete updatedOptions.syncKey;
			WF.options.save(updatedOptions);

			syncKey.value = "";
			updateSyncUIState();

			msgLabel = "Key removed and cloud data deleted.";
			WF.toast.show(msgLabel, { type: "success" });
			WF.logs.AddLog(msgLabel)
		} catch (err) {
			msgLabel = "Error deleting key and cloud data.";
			reportSyncError(err, msgLabel, "DELETE");
		}
	}));

	syncKeyRevealBtn.addEventListener("click", () => {
		const isRevealed = syncKey.type === "text";
		syncKey.type = isRevealed ? "password" : "text";
		syncKeyRevealBtn.setAttribute("aria-pressed", String(!isRevealed));
		syncKeyRevealBtn.textContent = isRevealed ? "Reveal" : "Hide";
	});

	function openSync() {
		WF.loadSync(); // Warm up the sync module while the user reads the panel
		updateSyncUIState();
		toggleOverlay(syncOverlay, true);
	}

	function closeSync() {
		toggleOverlay(syncOverlay, false);
		syncKey.type = "password";
		syncKeyRevealBtn.setAttribute("aria-pressed", "false");
		syncKeyRevealBtn.textContent = "Reveal";
	}
		
	getEl("btn-sync-toggle").addEventListener("click", openSync);
	getEl("btn-sync-close").addEventListener("click", closeSync);
	
	syncOverlay.addEventListener("click", (event) => {
		if (event.target === syncOverlay) closeSync();
	});
	
	function openInfo() {
		toggleOverlay(infoOverlay, true);
	}

	function closeInfo() {
		toggleOverlay(infoOverlay, false);
	}

	function openWelcome() {
		toggleOverlay(welcomeOverlay, true);
	}

	function closeWelcome() {
		toggleOverlay(welcomeOverlay, false);
		localStorage.setItem(WELCOME_SEEN_KEY, "1");
	}

	getEl("btn-welcome-close").addEventListener("click", closeWelcome);

	welcomeOverlay.addEventListener("click", (event) => {
		if (event.target === welcomeOverlay) closeWelcome();
	});

	getEl("info-open-welcome").addEventListener("click", (event) => {
		event.preventDefault();
		closeInfo();
		openWelcome();
	});

	let deleteClickCount = 0;
	let deleteResetTimer = null;

	function resetDeleteButton() {
		deleteClickCount = 0;
		deleteBtn.textContent = deleteBtn.dataset.defaultLabel;
		deleteBtn.classList.remove("confirming");
		clearTimeout(deleteResetTimer);
	}

	getEl("btn-info-toggle").addEventListener("click", openInfo);
	getEl("btn-info-close").addEventListener("click", closeInfo);

	deleteBtn.addEventListener("click", () => {
		clearTimeout(deleteResetTimer);
		deleteClickCount++;

		if (deleteClickCount > CONFIRM_STEPS.length) {
			WF.undo.clear();
			WF.storage.clearAll();
			location.reload();
			WF.logs.AddLog("All data are deleted.")
			return;
		}

		deleteBtn.classList.add("confirming");
		deleteBtn.textContent = CONFIRM_STEPS[deleteClickCount - 1];
		deleteResetTimer = setTimeout(resetDeleteButton, DELETE_CONFIRM_TIMEOUT_MS);
	});

	infoOverlay.addEventListener("click", (event) => {
		if (event.target === infoOverlay) closeInfo();
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			closeSync();
			closeInfo();
			closeStats();
			closeOptions();
			closeWelcome();
			closeLogs();
		}
	});

	getEl("info-project-link-live").href = WF.PROJECT_URL;
	getEl("info-project-link-src").href = WF.PROJECT_SRC;

	function renderChangelog() {
		changelogList.textContent = "";

		if (!WF.CHANGELOG || WF.CHANGELOG.length === 0) {
			const emptyLi = document.createElement("li");
			emptyLi.className = "info-empty";
			emptyLi.textContent = "No changelog entries yet.";
			changelogList.appendChild(emptyLi);
			return;
		}

		const fragment = document.createDocumentFragment();

		WF.CHANGELOG.forEach((entry, index) => {
			if (!entry || !Array.isArray(entry.text)) return;

			const li = document.createElement("li");
			li.className = "changelog-entry" + (index === 0 ? " expanded" : "");

			const header = document.createElement("div");
			header.className = "changelog-entry-header";

			const version = document.createElement("button");
			version.className = "changelog-version";
			version.type = "button";
			
			const dateEl = document.createElement("strong");
			dateEl.textContent = `${entry.date} - Game version: ${entry.version}`;
			version.append(dateEl);

			header.append(version);

			const body = document.createElement("div");
			body.className = "changelog-entry-text";

			entry.text.forEach((textLine) => {
				const p = document.createElement("p");
				p.textContent = textLine;
				body.appendChild(p);
			});

			if (entry.items && (entry.items.new?.length || entry.items.removed?.length)) {
				const itemList = document.createElement("button");
				itemList.type = "button";
				itemList.className = "item-info-btn";
				itemList.textContent = "Show item changes";

				itemList.addEventListener("click", (e) => {
					e.stopPropagation();
					openNameListGeneric(`Item changes for update ${entry.date}`, entry.items);
				});

				header.appendChild(itemList);
			}

			li.append(header, body);
			fragment.appendChild(li);
		});

		changelogList.appendChild(fragment);
	}

	changelogList.addEventListener("click", (event) => {
		const header = event.target.closest(".changelog-entry-header");
		if (!header) return;
		const entry = header.closest(".changelog-entry");
		const wasExpanded = entry.classList.contains("expanded");

		changelogList.querySelectorAll(".changelog-entry").forEach((el) => el.classList.remove("expanded"));
		if (!wasExpanded) entry.classList.add("expanded");
	});

	renderChangelog();

	function openStats() {
		renderStatsTable();
		renderMasteryBreakdown();
		renderEndoSpent();
		toggleOverlay(statsOverlay, true);
	}

	function closeStats() {
		toggleOverlay(statsOverlay, false);
	}

	async function loadShareModule() {
		shareModulePromise ??= import("./share.min.js?v=" + WF.WCT_VERSION).catch((err) => {
			shareModulePromise = null;
			throw err;
		});
		const mod = await shareModulePromise;

		if (!shareViewer && typeof mod.createFullscreenViewerController === "function") {
			shareViewer = mod.createFullscreenViewerController({
				viewerEl: getEl("share-fullscreen-viewer"),
				stageEl: getEl("share-fullscreen-stage"),
				imgEl: getEl("share-fullscreen-img"),
				closeBtnEl: getEl("btn-share-fullscreen-close"),
			});
		}
		return mod;
	}

	function closeShare() {
		shareViewer?.close();
		toggleOverlay(shareOverlay, false);
	}

	async function refreshSharePreview() {
		const seq = ++shareRenderSeq;
		shareDownloadBtn.disabled = true;
		sharePreviewImg.classList.add("hidden");
		shareStatusText.classList.remove("hidden");
		shareStatusText.textContent = "Generating preview...";

		try {
			const mod = await loadShareModule();
			if (typeof mod.generateShareImage !== "function" || typeof mod.blobToDataUrl !== "function") {
				throw new TypeError("Share module exports are missing");
			}
			const blob = await mod.generateShareImage({
				wf: WF,
				usePlayerTheme: Boolean(shareUsePlayerThemeCb?.checked),
			});
			const dataUrl = await mod.blobToDataUrl(blob);
			if (seq !== shareRenderSeq) return;

			currentShareBlob = blob;
			currentShareDataUrl = dataUrl;
			sharePreviewImg.src = dataUrl;
			sharePreviewImg.classList.remove("hidden");
			shareStatusText.classList.add("hidden");
			shareDownloadBtn.disabled = false;
		} catch (err) {
			if (seq !== shareRenderSeq) return;
			currentShareBlob = null;
			currentShareDataUrl = "";
			shareStatusText.textContent = "Could not generate the share image.";
			WF.logs?.AddLog?.("Share preview generation failed", "error", err);
			WF.toast?.show?.("Could not generate the share image", { type: "error" });
		}
	}

	async function openShare() {
		if (shareUsePlayerThemeCb && shareUsePlayerThemeCb.dataset.initialized !== "1") {
			shareUsePlayerThemeCb.checked = true;
			shareUsePlayerThemeCb.dataset.initialized = "1";
		}
		toggleOverlay(shareOverlay, true);
		await refreshSharePreview();
	}

	getEl("btn-share-toggle").addEventListener("click", openShare);
	getEl("btn-share-close").addEventListener("click", closeShare);
	shareOverlay.addEventListener("click", (event) => {
		if (event.target === shareOverlay) closeShare();
	});

	shareUsePlayerThemeCb?.addEventListener("change", () => {
		if (shareOverlay.classList.contains("visible")) {
			refreshSharePreview();
		}
	});

	shareDownloadBtn?.addEventListener("click", async () => {
		if (!currentShareBlob) return;
		try {
			const mod = await loadShareModule();
			if (typeof mod.downloadShareBlob === "function") {
				mod.downloadShareBlob(currentShareBlob);
			}
		} catch (err) {
			WF.logs?.AddLog?.("Share image download failed", "error", err);
			WF.toast?.show?.("Could not download the share image", { type: "error" });
		}
	});

	sharePreviewImg?.addEventListener("click", async () => {
		if (!currentShareDataUrl) return;
		const mod = await loadShareModule();
		if (typeof mod.createFullscreenViewerController === "function" && !shareViewer) {
			await loadShareModule();
		}
		shareViewer?.open(currentShareDataUrl);
	});

	getEl("btn-stats-toggle").addEventListener("click", openStats);
	getEl("btn-stats-close").addEventListener("click", closeStats);

	statsOverlay.addEventListener("click", (event) => {
		if (event.target === statsOverlay) closeStats();
	});

	function buildTableHead(labels) {
		const thead = document.createElement("thead");
		const tr = document.createElement("tr");
		labels.forEach((label) => {
			const th = document.createElement("th");
			th.scope = "col";
			th.textContent = label;
			th.className = "nav-group-label";
			tr.appendChild(th);
		});
		thead.appendChild(tr);
		return thead;
	}

	function appendTableRow(fragment, cells, className) {
		const tr = document.createElement("tr");
		if (className) tr.className = className;
		cells.forEach((cell) => {
			const td = document.createElement("td");
			if (cell && typeof cell === "object" && cell.strong) {
				const strong = document.createElement("strong");
				strong.textContent = cell.text;
				td.appendChild(strong);
			} else {
				td.textContent = cell;
			}
			tr.appendChild(td);
		});
		fragment.appendChild(tr);
	}

	function renderStatsTable() {
		const table = getEl("stats-table");
		table.textContent = "";
		const thead = buildTableHead(["Category", "Progress", "%"]);
		const tbody = document.createElement("tbody");
		const fragment = document.createDocumentFragment();
		const rows = [];

		WF.NAV_GROUPS.forEach((group) => {
			const rawTypes = [...group.types, ...(group.subgroups || []).flatMap((sg) => sg.types)];
			rawTypes.forEach((typeObj) => {
				const category = typeObj.name || typeObj;
				const stats = WF.render.getCategoryStats(category);
				if (stats.total === 0) return;
				rows.push({ label: typeObj.label || category, stats });
			});
		});

		const totalOwned = rows.reduce((sum, r) => sum + r.stats.owned, 0);
		const totalAll = rows.reduce((sum, r) => sum + r.stats.total, 0);
		const globalPercent = totalAll > 0 ? Math.round((totalOwned / totalAll) * 100) : 0;

		appendTableRow(fragment, [{ text: "Global progression", strong: true }, `${formatNumber(totalOwned)}/${formatNumber(totalAll)}`, `${globalPercent}%`], "global-progression");

		rows.forEach(({ label, stats }) => {
			appendTableRow(fragment, [label, `${formatNumber(stats.owned)}/${formatNumber(stats.total)}`, `${stats.percent}%`]);
		});

		tbody.appendChild(fragment);
		table.append(thead, tbody);
	};

	function openNameListGeneric(title, items) {
		itemListTitle.textContent = `${title}`;
		toggleOverlay(itemListOverlay, true);
		WF.render.renderTableByName(itemListBody, items);
		
		requestAnimationFrame(() => {
			itemListBody.scrollTop = 0;
		});
  }

	function openItemListGeneric(title, matching) {
    itemListTitle.textContent = `${title} (${matching.length})`;
    toggleOverlay(itemListOverlay, true);
    WF.render.renderFlagList(itemListBody, matching);
    
    requestAnimationFrame(() => {
      itemListBody.scrollTop = 0;
    });
  }

  function openItemList(title, flagField) {
    const matching = WF.data.filter((item) => item[flagField]);
    openItemListGeneric(title, matching);
  }

  function openBreakdownItemList(groupIndex, rowIndex, title) {
    const matching = WF.mastery.getGroupRowItems(groupIndex, rowIndex).filter((item) => WF.mastery.itemMasteryXp(item) > 0);
    openItemListGeneric(title, matching);
  }

	function buildBreakdownItem(value, label, onShowList = null) {
		const item = document.createElement("div");
		item.className = "breakdown-item";

		const valueEl = document.createElement("span");
		valueEl.className = "breakdown-value";
		valueEl.textContent = formatNumber(value);

		const labelEl = document.createElement("span");
		labelEl.className = "breakdown-label";
		labelEl.textContent = label;

		item.append(valueEl, labelEl);

		if (onShowList) {
			const showBtn = document.createElement("button");
			showBtn.type = "button";
			showBtn.className = "item-info-btn";
			showBtn.textContent = "Show item list";
			showBtn.addEventListener("click", onShowList);
			item.appendChild(showBtn);
		}

		return item;
	}

	const formatOwnedTotal = (owned, total) => `(${formatNumber(owned)}/${formatNumber(total)})`;

	function renderMasteryBreakdown() {
		const container = getEl("mastery-breakdown");
		container.textContent = "";

		const progress = WF.storage.load();
		const groups = WF.mastery.getBreakdown(progress);
		const totals = WF.mastery.getInfo(progress);
		const equipments = WF.mastery.getBreakdownFor(progress, "total");
		const missions = WF.mastery.getBreakdownFor(progress, "mission");
		const intrinsics = WF.mastery.getBreakdownFor(progress, "intrinsic");
		const fragment = document.createDocumentFragment();

		const globalSeparator = document.createElement("div");
		globalSeparator.className = "breakdown-separator";
		fragment.appendChild(globalSeparator);

		fragment.appendChild(buildBreakdownItem(totals.totalXp, `Mastery`));
		fragment.appendChild(buildBreakdownItem(equipments.xp, `Equipments ${formatOwnedTotal(equipments.owned, equipments.total)} (Ingame count is wrong)`));
		fragment.appendChild(buildBreakdownItem(missions.xp, `Missions ${formatOwnedTotal(missions.owned, missions.total)}`));
		fragment.appendChild(buildBreakdownItem(intrinsics.xp, `Intrinsics`));

		fragment.appendChild(globalSeparator);

		groups.forEach((group, groupIndex) => {
			group.forEach((row, rowIndex) => {
				fragment.appendChild(buildBreakdownItem(
					row.xp,
					`${row.label} ${formatOwnedTotal(row.owned, row.total)}`,
					() => openBreakdownItemList(groupIndex, rowIndex, row.label)
				));
			});

			if (groupIndex < groups.length - 1) {
				const separator = document.createElement("div");
				separator.className = "breakdown-separator";
				fragment.appendChild(separator);
			}
		});

		container.appendChild(fragment);
	}
	
	function capitalizeFirstLetter(val) {
		return String(val).charAt(0).toUpperCase() + String(val).slice(1);
	}
	
	function renderEndoSpent() {
		const table = getEl("endo-spent");
		table.textContent = "";

		const thead = buildTableHead(["Rarity", "Mods Owned", "Mods Total", "Endo Spent", "Endo Total"]);
		const tbody = document.createElement("tbody");
		const fragment = document.createDocumentFragment();

		const progress = WF.storage.load();
		const includePvpItems = WF.options.load().includePvpItems;

		const modItems = WF.data.filter((item) => (item.category || "").toLowerCase() === "mod" && (includePvpItems || !item.conclave));

		const totalsByRarity = {};
		Object.keys(WF.ENDO).forEach((rarity) => { totalsByRarity[rarity] = { itemsTotal: 0, itemsOwned: 0, endoTotal: 0, endoSpent: 0 }; });

		const grand = { itemsTotal: 0, itemsOwned: 0, endoTotal: 0, endoSpent: 0 };

		for (const item of modItems) {
			const rarity = totalsByRarity[item.rarity];
			const owned = !!progress[item.item_name];
			const endo = +item.endoSpent || 0;

			rarity.itemsTotal += 1;
			rarity.endoTotal += endo;
			grand.itemsTotal += 1;
			grand.endoTotal += endo;

			if (owned) {
				rarity.itemsOwned += 1;
				rarity.endoSpent += endo;
				grand.itemsOwned += 1;
				grand.endoSpent += endo;
			}
		}

		appendTableRow(fragment, [{ text: "Total", strong: true }, formatNumber(grand.itemsOwned), formatNumber(grand.itemsTotal), formatNumber(grand.endoSpent), formatNumber(grand.endoTotal)], "global-progression");

		Object.keys(WF.ENDO).forEach((rarity) => {
			const r = totalsByRarity[rarity];
			appendTableRow(fragment, [capitalizeFirstLetter(rarity), formatNumber(r.itemsOwned), formatNumber(r.itemsTotal), formatNumber(r.endoSpent), formatNumber(r.endoTotal)]);
		});

		tbody.appendChild(fragment);
		table.append(thead, tbody);
	}

	function renderLogs() {
		const body = logsOverlay.querySelector(".info-modal-body");
		body.replaceChildren();

		const logs = WF.logs.GetLogs();

		if (logs.length === 0) {
			const empty = document.createElement("p");
			empty.textContent = "No logs.";
			body.appendChild(empty);
			return;
		}

		const container = document.createElement("div");
		container.className = "logs-body";

		const table = document.createElement("table");
		table.className = "logs-table";

		const thead = buildTableHead(["Date", "Message"]);
		const tbody = document.createElement("tbody");
		const fragment = document.createDocumentFragment();

		for (const log of logs) {
			appendTableRow(fragment, [
				new Date(log.Date).toLocaleString(),
				log.Message,
			], log.Type);
		}

		tbody.appendChild(fragment);
		table.append(thead, tbody);
		container.appendChild(table);
		body.appendChild(container);
	}

	function openLogs()
	{
		renderLogs();
		toggleOverlay(logsOverlay, true);
	}

	function closeLogs()
	{
		toggleOverlay(logsOverlay, false);
	}

	getEl("btn-logs-open").addEventListener("click", openLogs);
	getEl("btn-logs-close").addEventListener("click", closeLogs);

	logsOverlay.addEventListener("click", (event) => {
		if (event.target === logsOverlay) closeLogs();
	});

	function getDataFilterEntries(rulesMap = WF?.DATA_FILTER_RULES) {
		if (!rulesMap || typeof rulesMap !== "object") return [];

		return Object.entries(rulesMap)
			.filter(([key, rule]) => typeof key === "string" && key.length > 0 && rule && typeof rule === "object")
			.map(([optionKey, rule]) => Object.freeze({ name: optionKey, optionKey, ...rule }));
	}

	function getRuleLogLabel(rule) {
		const title = typeof rule?.title === "string" ? rule.title.trim() : "";
		return title ? `Add ${title}` : "Add items";
	}

	function resolveFilterOptionControls(rulesMap = WF?.DATA_FILTER_RULES) {
		return getDataFilterEntries(rulesMap).map((rule) => {
			const checkbox = typeof rule.checkboxId === "string" ? getEl(rule.checkboxId) : null;
			if (!(checkbox instanceof HTMLInputElement)) {
				console.warn(`Missing checkbox element for filter rule "${rule.optionKey}".`);
			}
			return Object.freeze({ rule, checkbox });
		});
	}
	
	function bindFilterOptionListeners(controls) {
		if (!Array.isArray(controls)) return;

		for (const { rule, checkbox } of controls) {
			if (!(checkbox instanceof HTMLInputElement)) continue;

			checkbox.addEventListener("change", () => {
				const isChecked = Boolean(checkbox.checked);

				try {
					const currentOptions = WF?.options?.load?.();
					const baseOptions = currentOptions && typeof currentOptions === "object" ? currentOptions : {};
					WF.options.save({ ...baseOptions, [rule.optionKey]: isChecked });
				} catch (error) {
					console.error(`Failed to persist option "${rule.optionKey}":`, error);
					return;
				}

				try {
					WF?.logs?.AddLog?.(`${getRuleLogLabel(rule)} is now ${isChecked}`);
				} catch (error) {
					console.error(`Failed to log option change for "${rule.optionKey}":`, error);
				}

				try {
					WF?.render?.renderAll?.();
					WF?.mastery?.render?.();
				} catch (error) {
					console.error(`Failed to re-render after updating "${rule.optionKey}":`, error);
				}
			});
		}
	}

	function syncFilterOptionCheckboxes(controls, options) {
		if (!Array.isArray(controls) || !options || typeof options !== "object") return;

		for (const { rule, checkbox } of controls) {
			if (checkbox instanceof HTMLInputElement) {
				checkbox.checked = Boolean(options[rule.optionKey]);
			}
		}
	}

	function bindFilterListTriggers(rulesMap = WF?.DATA_FILTER_RULES) {
		for (const rule of getDataFilterEntries(rulesMap)) {
			const trigger = typeof rule.triggerId === "string" ? getEl(rule.triggerId) : null;
			if (!(trigger instanceof Element)) {
				console.warn(`Missing trigger element for filter rule "${rule.optionKey}".`);
				continue;
			}

			trigger.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();

				if (typeof openItemList !== "function") {
					console.error("openItemList is not a function.");
					return;
				}

				try {
					// Use itemFlag as the canonical filter key across triggers and data filters.
					openItemList(rule.title, rule.itemFlag);
				} catch (error) {
					console.error(`Failed to open item list for "${rule.optionKey}":`, error);
				}
			});
		}
	}

	function openOptions() {
		const options = WF?.options?.load?.() ?? {};
		includeOptionsCheckbox.checked = Boolean(options.includeOptionsInExport);
		includeSyncKeyCheckbox.checked = Boolean(options.includeSyncKeyInExport);
		syncFilterOptionCheckboxes(filterOptionControls, options);

		const themeContainer = optionsOverlay?.querySelector?.(".theme-swatches");
		renderThemeSwatches(themeContainer);

		toggleOverlay(optionsOverlay, true);
	}

	function renderThemeSwatches(containerEl) {
		if (!containerEl) return;
		containerEl.replaceChildren();

		const fragment = document.createDocumentFragment();

		Object.entries(WF.THEME_DEFAULTS).forEach(([cssVar, themeConfig]) => {
			const currentColor = WF.theme.getColor(cssVar);

			const label = document.createElement("label");
			label.className = "theme-swatch";
			label.dataset.var = cssVar;

			const input = document.createElement("input");
			input.type = "color";
			input.value = currentColor;

			input.addEventListener("input", (e) => {
				document.documentElement.style.setProperty(cssVar, e.target.value);
			});
			
			input.addEventListener("change", (e) => {
				WF.theme.setColor(cssVar, e.target.value);
				WF.logs.AddLog(`Theme "${themeConfig.label}" changed to ${e.target.value}`);
			});

			const span = document.createElement("span");
			span.className = "theme-swatch-label";
			span.textContent = themeConfig.label;

			label.append(input, span);
			fragment.appendChild(label);
		});

		containerEl.appendChild(fragment);
	}

	function closeOptions() {
		toggleOverlay(optionsOverlay, false);
		resetDeleteButton();
	}

	getEl("btn-options-toggle").addEventListener("click", openOptions);
	getEl("btn-options-close").addEventListener("click", closeOptions);

	function closeItemList() {
		toggleOverlay(itemListOverlay, false);
		itemListFooter.hidden = true; // Merge footer is only meant for the public profile preview
	}

	getEl("btn-item-list-close").addEventListener("click", closeItemList);

	// Previews the items a public profile merge would set as owned, reusing the item list overlay
	window.addEventListener("wf:profile-merge-ready", (event) => {
		const items = event.detail?.items ?? [];
		if (items.length === 0) {
			WF.toast.show("Nothing to merge: no new player items to set as owned", { type: "info" });
			return;
		}
		closeImportApi();
		openItemListGeneric("Player items to be owned", items);
		itemListFooter.hidden = false;
	});

	getEl("btn-item-list-merge").addEventListener("click", () => {
		try {
			const count = WF.exportImport.applyPendingMerge();
			WF.render.renderAll();
			WF.mastery.render();
			WF.toast.show(`Merge successful: ${count} item(s) set as owned.`, { type: "success" });
		} catch (error) {
			WF.logs.AddLog("Public profile merge failed", "error", error);
			WF.toast.show("Merge failed", { type: "error" });
		} finally {
			closeItemList();
		}
	});

	itemListOverlay.addEventListener("click", (event) => {
		if (event.target === itemListOverlay) closeItemList();
	});

	optionsOverlay.addEventListener("click", (event) => {
		if (event.target === optionsOverlay) closeOptions();
	});

	includeOptionsCheckbox.addEventListener("change", () => {
		WF.options.save({ ...WF.options.load(), includeOptionsInExport: includeOptionsCheckbox.checked });
		if(!includeOptionsCheckbox.checked) {
			includeSyncKeyCheckbox.checked = false;
			WF.toast.show(`Include SYNC secret key is now disabled.`, { type: "info", timeoutMs: 5000 });
		}
		WF.logs.AddLog(`Save options when exporting is now ${includeOptionsCheckbox.checked}`);
	});

	includeSyncKeyCheckbox.addEventListener("change", () => {
		if (includeOptionsCheckbox.checked) {
			WF.options.save({ ...WF.options.load(), includeSyncKeyInExport: includeSyncKeyCheckbox.checked });
			if (includeSyncKeyCheckbox.checked) WF.toast.show("Your export file will now contain your secret sync key. Keep it private", { type: "info", timeoutMs: 5000 });
		} else {
			includeSyncKeyCheckbox.checked = false;
			WF.toast.show(`To export your SYNC key you need to enable "Save options when exporting" first.`, { type: "info", timeoutMs: 5000 });
		}
		WF.logs.AddLog(`Include the SYNC secret key in the export file is now ${includeSyncKeyCheckbox.checked}`);
	});
	
	getEl("btn-theme-reset").addEventListener("click", () => {
		WF.theme.reset();
		const themeContainer = optionsOverlay.querySelector(".theme-swatches");
		renderThemeSwatches(themeContainer);
		WF.logs.AddLog("Theme reset to default values.");
	});

	window.addEventListener("wf:progress-changed", WF.mastery.render);

	WF.mastery.render();
	WF.render.renderAll();
	
	initWelcome();

	bindFilterOptionListeners(filterOptionControls);
	bindFilterListTriggers();
});
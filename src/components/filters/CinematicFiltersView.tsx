'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CircleDashed,
  Columns2,
  Download,
  Film,
  Layers,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  SunDim,
  Trash2,
  Upload,
} from 'lucide-react';
import { useImageEditor } from '../../hooks/useImageEditor';
import { fitAspectSize, useElementSize } from '../../hooks/useElementSize';
import { FILTER_PRESETS, getFilterPresetById } from '../../lib/filters/presets';
import { exportProcessedImage, renderFilterThumbnail } from '../../lib/image-processing/pipeline';
import { extensionForMime, stripExtension, triggerBlobDownload } from '../../lib/utilities/format';
import { SamplePhotoItem } from '../../lib/utilities/samples';
import {
  DEFAULT_ACTIVE_FILTER,
  FilterCategory,
  SavedCustomFilter,
} from '../../types/filters';
import { ExportFormat } from '../../types/image';
import { ComparisonSliderOverlay } from '../shared/ComparisonSlider';
import { DropzoneUpload } from '../shared/DropzoneUpload';
import { EditorWorkspaceShell, useEditorDrawerState } from '../shared/EditorWorkspaceShell';
import { ExportModal } from '../shared/ExportModal';
import {
  MobileDockShell,
  MobileOptionButton,
  MobileProgressSlider,
} from '../shared/MobileStudioControls';

interface CinematicFiltersViewProps {
  editor: ReturnType<typeof useImageEditor>;
  customFilters: SavedCustomFilter[];
  isLoadingUpload: boolean;
  uploadError: string | null;
  uploadWarning: string | null;
  defaultExportFormat: 'image/png' | 'image/jpeg' | 'image/webp';
  defaultExportQuality: number;
  onUploadFiles: (files: FileList) => Promise<void>;
  onSelectSample: (sample: SamplePhotoItem) => Promise<void>;
  onSaveCustomFilter: (filter: SavedCustomFilter) => Promise<void>;
  onDeleteCustomFilter: (id: string) => Promise<void>;
  onOpenInEditor: () => void;
}

const FILTER_CATEGORIES: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All (30)' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'vintage', label: 'Vintage' },
  { id: 'film', label: 'Film' },
  { id: 'creative', label: 'Creative' },
  { id: 'custom', label: 'Saved' },
];

export function CinematicFiltersView({
  editor,
  customFilters,
  isLoadingUpload,
  uploadError,
  uploadWarning,
  defaultExportFormat,
  defaultExportQuality,
  onUploadFiles,
  onSelectSample,
  onSaveCustomFilter,
  onDeleteCustomFilter,
  onOpenInEditor,
}: CinematicFiltersViewProps) {
  const [category, setCategory] = useState<FilterCategory>('all');
  const [mobileGradeTool, setMobileGradeTool] = useState<
    'intensity' | 'grain' | 'fade' | 'vignette' | 'secondary' | 'save' | null
  >(null);
  const [compareMode, setCompareMode] = useState(false);
  const [comparePos, setComparePos] = useState(50);
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({});
  const [customName, setCustomName] = useState('');
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);

  const drawer = useEditorDrawerState();
  const stageContainer = useElementSize<HTMLDivElement>();

  const { loadedImage, imageElement, docState } = editor;

  useEffect(() => {
    editor.requestRender();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!imageElement) {
      setThumbnails({});
      return;
    }

    let cancelled = false;
    const nextThumbs: Record<string, string> = {};
    let idx = 0;

    const batchRender = () => {
      if (cancelled) return;
      const batchEnd = Math.min(FILTER_PRESETS.length, idx + 5);
      for (; idx < batchEnd; idx++) {
        const preset = FILTER_PRESETS[idx];
        nextThumbs[preset.id] = renderFilterThumbnail(imageElement, preset.id, 130);
      }
      setThumbnails({ ...nextThumbs });
      if (idx < FILTER_PRESETS.length) {
        window.setTimeout(batchRender, 16);
      }
    };

    nextThumbs['original'] = renderFilterThumbnail(imageElement, null, 130);
    setThumbnails({ ...nextThumbs });
    const timer = window.setTimeout(batchRender, 10);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [imageElement]);

  const filteredPresets = useMemo(() => {
    if (category === 'all') return FILTER_PRESETS;
    if (category === 'custom') return [];
    return FILTER_PRESETS.filter((f) => f.category === category);
  }, [category]);

  const handleSaveCustomPreset = async () => {
    const trimmed = customName.trim();
    if (!trimmed) return;
    await onSaveCustomFilter({
      id: `cf_${Date.now().toString(36)}`,
      name: trimmed,
      createdAt: Date.now(),
      state: { ...docState.filter },
      adjustments: {},
    });
    setCustomName('');
    setSaveNotice(`Saved "${trimmed}"`);
    window.setTimeout(() => setSaveNotice(null), 2200);
  };

  const handleExport = async (format: ExportFormat, quality: number, filename: string) => {
    if (!imageElement) return;
    setIsExporting(true);
    try {
      const blob = await exportProcessedImage(
        imageElement,
        docState.adjustments,
        docState.transform,
        docState.filter,
        format,
        quality
      );
      triggerBlobDownload(blob, `${stripExtension(filename)}.${extensionForMime(format)}`);
      setExportOpen(false);
    } finally {
      setIsExporting(false);
    }
  };

  if (!loadedImage || !imageElement) {
    return (
      <div className="flex min-h-0 w-full max-w-[1600px] flex-1 flex-col overflow-hidden bg-[#F8FAFD] dark:bg-[#0F141C] lg:rounded-4xl">
        <div className="studio-scroll flex-1 overflow-y-auto px-4 my-6 sm:px-6 md:px-8 lg:px-10 lg:my-8">
          <div className="mx-auto w-full ">
            <div className="mb-6">
              <h1 className="font-display text-2xl font-bold text-[#202124] dark:text-[#F1F3F4]">
                Cinematic & Vintage Filters
              </h1>
              <p className="mt-1 text-sm text-[#5F6368] dark:text-[#9AA0A6]">
                Explore 30 real-time film emulations, split-tone color grades, grain textures, and
                custom filter combinations.
              </p>
            </div>
            <DropzoneUpload
              title="Load a photo to preview 30 cinematic filters"
              subtitle="Every filter renders live pixel-accurate color grading directly on your photo."
              isLoading={isLoadingUpload}
              error={uploadError}
              warning={uploadWarning}
              onFilesSelected={(files) => void onUploadFiles(files)}
              onSampleSelected={(sample) => void onSelectSample(sample)}
            />
          </div>
        </div>
      </div>
    );
  }

  const activePreset = getFilterPresetById(docState.filter.filterId);
  const swap = docState.transform.rotate90 === 90 || docState.transform.rotate90 === 270;
  const baseW = swap ? loadedImage.height : loadedImage.width;
  const baseH = swap ? loadedImage.width : loadedImage.height;
  const outW = docState.transform.resizeWidth || Math.round(baseW * docState.transform.crop.width);
  const outH = docState.transform.resizeHeight || Math.round(baseH * docState.transform.crop.height);
  const fittedStage = fitAspectSize(stageContainer.width, stageContainer.height, outW, outH, 24);

  const toolbarContent = (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="min-w-0 hidden">
        <h1 className="font-display text-sm font-semibold text-[#202124] sm:text-base dark:text-[#F1F3F4]">
          Cinematic Filters
        </h1>
        <p className="truncate text-xs text-[#5F6368] dark:text-[#9AA0A6]">
          {activePreset ? `${activePreset.name} · ${docState.filter.intensity}%` : 'No filter selected'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5 w-full">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => replaceInputRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DADCE0] px-2.5 text-xs font-medium text-[#202124] hover:bg-[#F8FAFD] whitespace-nowrap shrink-0 sm:px-3 dark:border-[#2B3340] dark:text-[#F1F3F4] dark:hover:bg-[#1F2735]"
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Change photo</span>
          </button>

          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap shrink-0 sm:px-3 ${
              compareMode
                ? 'bg-[#E8F0FE] text-[#1A73E8] dark:bg-[#4285F4]/20 dark:text-[#8AB4F8]'
                : 'border border-[#DADCE0] text-[#5F6368] hover:bg-[#F8FAFD] dark:border-[#2B3340] dark:text-[#9AA0A6] dark:hover:bg-[#1F2735]'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Compare</span>
          </button>

          <button
            type="button"
            onClick={onOpenInEditor}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DADCE0] px-2.5 text-xs font-medium text-[#202124] hover:bg-[#F8FAFD] whitespace-nowrap shrink-0 sm:px-3 dark:border-[#2B3340] dark:text-[#F1F3F4] dark:hover:bg-[#1F2735]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Fine-tune in Editor</span>
          </button>

          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="studio-cta-focus inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#4285F4] px-3 text-xs font-medium text-white shadow-xs hover:bg-[#1A73E8] whitespace-nowrap shrink-0 sm:px-4"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export</span>
          </button>
        </div>

        <button
          type="button"
          onClick={drawer.toggle}
          aria-expanded={drawer.isOpen}
          className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
            drawer.isOpen
              ? 'border-[#4285F4]/40 bg-[#E8F0FE] text-[#1A73E8] dark:border-[#8AB4F8]/40 dark:bg-[#4285F4]/20 dark:text-[#8AB4F8]'
              : 'studio-edit-beacon border-[#4285F4]/55 bg-white text-[#202124] hover:bg-[#F8FAFD] dark:border-[#8AB4F8]/55 dark:bg-[#0F141C] dark:text-[#F1F3F4] dark:hover:bg-[#1F2735]'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Grade</span>
        </button>

      </div>
    </div>
  );

  const inspectorPanel = (
    <div className="studio-scroll flex-1 space-y-6 overflow-y-auto overscroll-contain p-4">
      <div>
        <h2 className="text-xs font-semibold text-[#5F6368] dark:text-[#9AA0A6]">
          Primary Filter Intensity
        </h2>
        {activePreset ? (
          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#202124] dark:text-[#F1F3F4]">
                {activePreset.name}
              </span>
              <span className="font-mono-num text-[#1A73E8] dark:text-[#8AB4F8]">
                {docState.filter.intensity}%
              </span>
            </div>
            <p className="text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              {activePreset.description}
            </p>
            <input
              type="range"
              min={0}
              max={100}
              value={docState.filter.intensity}
              onChange={(e) =>
                editor.updateFilter(
                  (prev) => ({ ...prev, intensity: Number(e.target.value) }),
                  false
                )
              }
              onMouseUp={() => editor.commitAdjustmentSnapshot()}
              onTouchEnd={() => editor.commitAdjustmentSnapshot()}
              className="studio-slider w-full"
            />
          </div>
        ) : (
          <p className="mt-2 text-xs text-[#5F6368] dark:text-[#9AA0A6]">
            Select any filter below the canvas to calibrate its intensity.
          </p>
        )}
      </div>

      <div className="space-y-2.5 border-t border-[#DADCE0] pt-4 dark:border-[#2B3340]">
        <h2 className="text-xs font-semibold text-[#5F6368] dark:text-[#9AA0A6]">
          Combine Secondary Grade
        </h2>
        <select
          value={docState.filter.secondaryFilterId ?? ''}
          onChange={(e) =>
            editor.updateFilter((prev) => ({
              ...prev,
              secondaryFilterId: e.target.value || null,
            }))
          }
          className="w-full rounded-xl border border-[#DADCE0] bg-[#F8FAFD] px-3 py-2 text-xs text-[#202124] dark:border-[#2B3340] dark:bg-[#0F141C] dark:text-[#F1F3F4]"
        >
          <option value="">None (single filter)</option>
          {FILTER_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.category})
            </option>
          ))}
        </select>

        {docState.filter.secondaryFilterId && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span>Blend weight</span>
              <span className="font-mono-num">{docState.filter.secondaryIntensity}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={docState.filter.secondaryIntensity}
              onChange={(e) =>
                editor.updateFilter(
                  (prev) => ({ ...prev, secondaryIntensity: Number(e.target.value) }),
                  false
                )
              }
              onMouseUp={() => editor.commitAdjustmentSnapshot()}
              onTouchEnd={() => editor.commitAdjustmentSnapshot()}
              className="studio-slider w-full"
            />
          </div>
        )}
      </div>

      <div className="space-y-3.5 border-t border-[#DADCE0] pt-4 dark:border-[#2B3340]">
        <h2 className="text-xs font-semibold text-[#5F6368] dark:text-[#9AA0A6]">
          Analog Texture & Optics
        </h2>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span>Film Grain</span>
            <span className="font-mono-num">{docState.filter.extraGrain}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={docState.filter.extraGrain}
            onChange={(e) =>
              editor.updateFilter(
                (prev) => ({ ...prev, extraGrain: Number(e.target.value) }),
                false
              )
            }
            onMouseUp={() => editor.commitAdjustmentSnapshot()}
            onTouchEnd={() => editor.commitAdjustmentSnapshot()}
            className="studio-slider w-full"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span>Faded Blacks</span>
            <span className="font-mono-num">{docState.filter.extraFade}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={docState.filter.extraFade}
            onChange={(e) =>
              editor.updateFilter(
                (prev) => ({ ...prev, extraFade: Number(e.target.value) }),
                false
              )
            }
            onMouseUp={() => editor.commitAdjustmentSnapshot()}
            onTouchEnd={() => editor.commitAdjustmentSnapshot()}
            className="studio-slider w-full"
          />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span>Edge Vignette</span>
            <span className="font-mono-num">{docState.filter.extraVignette}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={docState.filter.extraVignette}
            onChange={(e) =>
              editor.updateFilter(
                (prev) => ({ ...prev, extraVignette: Number(e.target.value) }),
                false
              )
            }
            onMouseUp={() => editor.commitAdjustmentSnapshot()}
            onTouchEnd={() => editor.commitAdjustmentSnapshot()}
            className="studio-slider w-full"
          />
        </div>
      </div>

      <div className="space-y-2.5 border-t border-[#DADCE0] pt-4 dark:border-[#2B3340]">
        <h2 className="text-xs font-semibold text-[#5F6368] dark:text-[#9AA0A6]">
          Save Combination
        </h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. Dusk Kodak 35"
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-[#DADCE0] bg-[#F8FAFD] px-3 py-2 text-xs text-[#202124] dark:border-[#2B3340] dark:bg-[#0F141C] dark:text-[#F1F3F4]"
          />
          <button
            type="button"
            disabled={!customName.trim()}
            onClick={() => void handleSaveCustomPreset()}
            className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#4285F4] px-3 text-xs font-medium text-white hover:bg-[#1A73E8] disabled:opacity-45 whitespace-nowrap shrink-0"
          >
            <BookmarkPlus className="h-3.5 w-3.5" />
            <span>Save</span>
          </button>
        </div>
        {saveNotice && <p className="text-xs font-medium text-[#34A853]">{saveNotice}</p>}
      </div>
    </div>
  );

  const toggleMobileTool = (
    tool: 'intensity' | 'grain' | 'fade' | 'vignette' | 'secondary' | 'save'
  ) => setMobileGradeTool((prev) => (prev === tool ? null : tool));

  const mobileInspectorPanel = (
    <MobileDockShell
      optionsStrip={
        <>
          <MobileOptionButton
            label="Intensity"
            icon={<Sparkles className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'intensity'}
            modified={Boolean(activePreset && docState.filter.intensity !== 100)}
            onClick={() => toggleMobileTool('intensity')}
          />
          <MobileOptionButton
            label="Grain"
            icon={<Film className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'grain'}
            modified={docState.filter.extraGrain > 0}
            onClick={() => toggleMobileTool('grain')}
          />
          <MobileOptionButton
            label="Fade"
            icon={<SunDim className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'fade'}
            modified={docState.filter.extraFade > 0}
            onClick={() => toggleMobileTool('fade')}
          />
          <MobileOptionButton
            label="Vignette"
            icon={<CircleDashed className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'vignette'}
            modified={docState.filter.extraVignette > 0}
            onClick={() => toggleMobileTool('vignette')}
          />
          <MobileOptionButton
            label="Blend"
            icon={<Layers className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'secondary'}
            modified={Boolean(docState.filter.secondaryFilterId)}
            onClick={() => toggleMobileTool('secondary')}
          />
          <MobileOptionButton
            label="Save"
            icon={<BookmarkPlus className="h-4.5 w-4.5" />}
            active={mobileGradeTool === 'save'}
            onClick={() => toggleMobileTool('save')}
          />
        </>
      }
      activeControl={
        mobileGradeTool === 'intensity' ? (
          activePreset ? (
            <MobileProgressSlider
              label={`${activePreset.name} Intensity`}
              value={docState.filter.intensity}
              min={0}
              max={100}
              defaultValue={100}
              formatValue={(v) => `${Math.round(v)}%`}
              onChange={(val) =>
                editor.updateFilter((prev) => ({ ...prev, intensity: val }), false)
              }
              onCommit={() => editor.commitAdjustmentSnapshot()}
              onReset={() =>
                editor.updateFilter((prev) => ({ ...prev, intensity: 100 }))
              }
              onCollapse={() => setMobileGradeTool(null)}
            />
          ) : (
            <p className="text-center text-xs text-[#5F6368] dark:text-[#9AA0A6]">
              Tap Done and pick a filter preset below to adjust its intensity.
            </p>
          )
        ) : mobileGradeTool === 'grain' ? (
          <MobileProgressSlider
            label="Film Grain"
            value={docState.filter.extraGrain}
            min={0}
            max={100}
            defaultValue={0}
            formatValue={(v) => `${Math.round(v)}%`}
            onChange={(val) =>
              editor.updateFilter((prev) => ({ ...prev, extraGrain: val }), false)
            }
            onCommit={() => editor.commitAdjustmentSnapshot()}
            onReset={() => editor.updateFilter((prev) => ({ ...prev, extraGrain: 0 }))}
            onCollapse={() => setMobileGradeTool(null)}
          />
        ) : mobileGradeTool === 'fade' ? (
          <MobileProgressSlider
            label="Faded Blacks"
            value={docState.filter.extraFade}
            min={0}
            max={100}
            defaultValue={0}
            formatValue={(v) => `${Math.round(v)}%`}
            onChange={(val) =>
              editor.updateFilter((prev) => ({ ...prev, extraFade: val }), false)
            }
            onCommit={() => editor.commitAdjustmentSnapshot()}
            onReset={() => editor.updateFilter((prev) => ({ ...prev, extraFade: 0 }))}
            onCollapse={() => setMobileGradeTool(null)}
          />
        ) : mobileGradeTool === 'vignette' ? (
          <MobileProgressSlider
            label="Edge Vignette"
            value={docState.filter.extraVignette}
            min={0}
            max={100}
            defaultValue={0}
            formatValue={(v) => `${Math.round(v)}%`}
            onChange={(val) =>
              editor.updateFilter((prev) => ({ ...prev, extraVignette: val }), false)
            }
            onCommit={() => editor.commitAdjustmentSnapshot()}
            onReset={() => editor.updateFilter((prev) => ({ ...prev, extraVignette: 0 }))}
            onCollapse={() => setMobileGradeTool(null)}
          />
        ) : mobileGradeTool === 'secondary' ? (
          <div className="space-y-2">
            <select
              value={docState.filter.secondaryFilterId ?? ''}
              onChange={(e) =>
                editor.updateFilter((prev) => ({
                  ...prev,
                  secondaryFilterId: e.target.value || null,
                }))
              }
              className="w-full rounded-xl border border-[#DADCE0] bg-white px-2.5 py-1.5 text-xs text-[#202124] dark:border-[#2B3340] dark:bg-[#171E29] dark:text-[#F1F3F4]"
            >
              <option value="">Secondary grade: None</option>
              {FILTER_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.category})
                </option>
              ))}
            </select>
            {docState.filter.secondaryFilterId && (
              <MobileProgressSlider
                label="Blend Weight"
                value={docState.filter.secondaryIntensity}
                min={0}
                max={100}
                defaultValue={50}
                formatValue={(v) => `${Math.round(v)}%`}
                onChange={(val) =>
                  editor.updateFilter(
                    (prev) => ({ ...prev, secondaryIntensity: val }),
                    false
                  )
                }
                onCommit={() => editor.commitAdjustmentSnapshot()}
                onCollapse={() => setMobileGradeTool(null)}
              />
            )}
          </div>
        ) : mobileGradeTool === 'save' ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="e.g. Dusk Kodak 35"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="h-8 min-w-0 flex-1 rounded-xl border border-[#DADCE0] bg-white px-2.5 text-xs text-[#202124] dark:border-[#2B3340] dark:bg-[#171E29] dark:text-[#F1F3F4]"
            />
            <button
              type="button"
              disabled={!customName.trim()}
              onClick={() => void handleSaveCustomPreset()}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl bg-[#4285F4] px-3 text-xs font-medium text-white hover:bg-[#1A73E8] disabled:opacity-45"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              <span>Save</span>
            </button>
          </div>
        ) : undefined
      }
      footerLeft={
        saveNotice ? (
          <span className="px-1 text-xs font-medium text-[#34A853]">{saveNotice}</span>
        ) : (
          <button
            type="button"
            onClick={() => editor.updateFilter(() => ({ ...DEFAULT_ACTIVE_FILTER }))}
            className="inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-[#5F6368] hover:bg-[#F1F3F4] dark:text-[#9AA0A6]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset grade</span>
          </button>
        )
      }
      onDone={drawer.closeMobile}
    />
  );

  return (
    <>
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*,.tif,.tiff,.avif,.svg,.bmp"
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            void onUploadFiles(e.target.files);
            e.target.value = '';
          }
        }}
      />

      <EditorWorkspaceShell
        toolbar={toolbarContent}
        inspector={inspectorPanel}
        mobileInspector={mobileInspectorPanel}
        inspectorTitle="Filter Grading"
        desktopOpen={drawer.desktopOpen}
        mobileOpen={drawer.mobileOpen}
        onCloseDesktop={drawer.closeDesktop}
        onCloseMobile={drawer.closeMobile}
      >
        {/* Live Canvas Viewport */}
        <div
          ref={stageContainer.ref}
          className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#EFF3F8] p-2 sm:p-5 dark:bg-[#0B0F16]"
        >
          <div
            style={
              fittedStage
                ? { width: `${fittedStage.width}px`, height: `${fittedStage.height}px` }
                : undefined
            }
            className="relative max-h-full max-w-full overflow-hidden rounded-lg shadow-lg"
          >
            <canvas
              ref={editor.previewCanvasRef}
              className="block h-full w-full object-contain checkerboard-bg"
            />
            <canvas
              ref={editor.beforeCanvasRef}
              style={{ clipPath: `inset(0 ${100 - comparePos}% 0 0)` }}
              className={`pointer-events-none absolute inset-0 h-full w-full object-contain ${
                compareMode ? 'opacity-100' : 'opacity-0'
              }`}
            />
            {compareMode && (
              <ComparisonSliderOverlay position={comparePos} onChange={setComparePos} />
            )}
          </div>
        </div>

        {/* Filter Category Tabs & Live Thumbnail Strip */}
        <div
          className={`shrink-0 border-t border-[#DADCE0] bg-white px-3 py-3 sm:px-4 dark:border-[#2B3340] dark:bg-[#171E29] ${
            drawer.mobileOpen ? 'hidden xl:block' : ''
          }`}
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="studio-scroll flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-[#F1F3F4] p-1 dark:bg-[#0F141C]">
              {FILTER_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#202124] shadow-xs dark:bg-[#232B38] dark:text-[#F1F3F4]'
                        : 'text-[#5F6368] hover:text-[#202124] dark:text-[#9AA0A6] dark:hover:text-[#F1F3F4]'
                    }`}
                  >
                    {cat.label}
                    {cat.id === 'custom' && customFilters.length > 0
                      ? ` (${customFilters.length})`
                      : ''}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => editor.updateFilter(() => ({ ...DEFAULT_ACTIVE_FILTER }))}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6368] hover:text-[#202124] whitespace-nowrap shrink-0 dark:text-[#9AA0A6] dark:hover:text-[#F1F3F4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear filter</span>
            </button>
          </div>

          {category === 'custom' ? (
            customFilters.length === 0 ? (
              <p className="py-4 text-center text-xs text-[#5F6368] dark:text-[#9AA0A6]">
                No saved custom combinations yet. Dial in a grade in the panel and save it.
              </p>
            ) : (
              <div className="studio-scroll grid max-h-32 grid-cols-2 gap-2.5 overflow-y-auto sm:grid-cols-3 md:grid-cols-4">
                {customFilters.map((cf) => (
                  <div
                    key={cf.id}
                    className="flex items-center justify-between rounded-xl border border-[#DADCE0] bg-[#F8FAFD] px-3 py-2 dark:border-[#2B3340] dark:bg-[#0F141C]"
                  >
                    <button
                      type="button"
                      onClick={() => editor.updateFilter(() => ({ ...cf.state }))}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-xs font-semibold text-[#202124] dark:text-[#F1F3F4]">
                        {cf.name}
                      </p>
                      <p className="truncate text-[11px] text-[#5F6368] dark:text-[#9AA0A6]">
                        {getFilterPresetById(cf.state.filterId)?.name ?? 'Custom grade'}
                      </p>
                    </button>
                    <button
                      type="button"
                      title="Delete saved filter"
                      onClick={() => void onDeleteCustomFilter(cf.id)}
                      className="ml-2 text-[#5F6368] hover:text-[#EA4335]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="studio-scroll flex gap-2.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() =>
                  editor.updateFilter((prev) => ({
                    ...prev,
                    filterId: null,
                  }))
                }
                className={`w-24 shrink-0 overflow-hidden rounded-xl border-2 text-left transition-all sm:w-26 ${
                  docState.filter.filterId === null
                    ? 'border-[#4285F4]'
                    : 'border-transparent hover:border-[#DADCE0] dark:hover:border-[#2B3340]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFF3F8] p-0.5 dark:bg-[#0B0F16]">
                  {thumbnails['original'] && (
                    <img
                      src={thumbnails['original']}
                      alt="Original"
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div className="bg-white px-2 py-1 dark:bg-[#0F141C]">
                  <p className="truncate text-[11px] font-medium text-[#202124] dark:text-[#F1F3F4]">
                    Original
                  </p>
                  <p className="text-[10px] text-[#5F6368] dark:text-[#9AA0A6]">No grade</p>
                </div>
              </button>

              {filteredPresets.map((preset) => {
                const active = docState.filter.filterId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      editor.updateFilter((prev) => ({
                        ...prev,
                        filterId: preset.id,
                        intensity: prev.filterId === preset.id ? prev.intensity : 100,
                      }))
                    }
                    className={`w-24 shrink-0 overflow-hidden rounded-xl border-2 text-left transition-all sm:w-26 ${
                      active
                        ? 'border-[#4285F4]'
                        : 'border-transparent hover:border-[#DADCE0] dark:hover:border-[#2B3340]'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFF3F8] p-0.5 dark:bg-[#0B0F16]">
                      {thumbnails[preset.id] ? (
                        <img
                          src={thumbnails[preset.id]}
                          alt={preset.name}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="h-full w-full animate-pulse bg-[#E8EAED] dark:bg-[#232B38]" />
                      )}
                    </div>
                    <div className="bg-white px-2 py-1 dark:bg-[#0F141C]">
                      <p className="truncate text-[11px] font-medium text-[#202124] dark:text-[#F1F3F4]">
                        {preset.name}
                      </p>
                      <p className="truncate text-[10px] capitalize text-[#5F6368] dark:text-[#9AA0A6]">
                        {preset.category}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </EditorWorkspaceShell>

      <ExportModal
        open={exportOpen}
        title="Export graded photo"
        defaultFilename={`${editor.projectName || 'pixora'}-graded`}
        defaultFormat={defaultExportFormat}
        defaultQuality={defaultExportQuality}
        dimensionsLabel={`${outW} × ${outH}px`}
        isExporting={isExporting}
        onClose={() => setExportOpen(false)}
        onExport={(fmt, q, name) => void handleExport(fmt, q, name)}
      />
    </>
  );
}

"use client";

import { Card, CardHeader } from "@/components/ui";
import { PipelineStage } from "@/lib/types";

interface ProcessingPipelineProps {
  stages: PipelineStage[];
  onStageClick?: (stageId: string) => void;
}

export function ProcessingPipeline({ stages, onStageClick }: ProcessingPipelineProps) {
  const totalCount = stages.reduce((sum, stage) => sum + stage.count, 0);

  return (
    <Card>
      <CardHeader
        title="Processing Pipeline"
        subtitle={`${totalCount} invoices in progress`}
      />
      <div className="space-y-3">
        {stages.map((stage, index) => {
          const percentage = totalCount > 0 ? (stage.count / totalCount) * 100 : 0;

          return (
            <button
              key={stage.id}
              onClick={() => onStageClick?.(stage.id)}
              className="w-full text-left group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: stage.color }}
                  />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                    {stage.label}
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {stage.count}
                </span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 group-hover:opacity-80"
                  style={{
                    width: `${Math.max(percentage, stage.count > 0 ? 5 : 0)}%`,
                    backgroundColor: stage.color,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Pipeline Flow Visualization */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => (
            <div key={stage.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium"
                  style={{ backgroundColor: stage.color }}
                >
                  {stage.count}
                </div>
                <span className="text-xs text-gray-500 mt-1 max-w-[60px] text-center leading-tight">
                  {stage.label}
                </span>
              </div>
              {index < stages.length - 1 && (
                <div className="w-8 h-0.5 bg-gray-200 mx-1 -mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

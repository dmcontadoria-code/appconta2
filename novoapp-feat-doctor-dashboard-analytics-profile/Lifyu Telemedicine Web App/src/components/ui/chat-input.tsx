import { Mic, SendHorizonal, Upload, Camera, Paperclip, X, Stethoscope } from "lucide-react";
import { useState, useRef } from "react";
import { cn } from "./utils";
import { Textarea } from "./textarea";
import { useAutoResizeTextarea } from "../../hooks/use-auto-resize-textarea";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Button } from "./button";

interface ChatInputProps {
  onSendMessage: (message: string, files?: File[]) => void;
  placeholder?: string;
  onTriageClick?: () => void;
  showTriageCTA?: boolean;
}

export default function ChatInput({ 
  onSendMessage, 
  placeholder = "Digite sua pergunta...",
  onTriageClick,
  showTriageCTA = false 
}: ChatInputProps) {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({
    minHeight: 56,
    maxHeight: 160,
  });

  const [inputValue, setInputValue] = useState("");
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const handleSend = () => {
    if (!inputValue.trim() && attachedFiles.length === 0) return;
    onSendMessage(inputValue, attachedFiles);
    setInputValue("");
    setAttachedFiles([]);
    adjustHeight(true);
  };

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files);
    setAttachedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    // Aqui você implementaria a lógica de gravação de áudio
    console.log("Recording:", !isRecording);
  };

  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  return (
    <div className="w-full">
      {/* Optional Triage CTA */}
      {showTriageCTA && onTriageClick && (
        <div className="mb-3 p-3 bg-gradient-to-r from-[#3B82F6]/5 to-[#34D399]/5 rounded-xl border border-[#3B82F6]/20">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              <Stethoscope className="w-4 h-4 text-[#3B82F6]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium mb-1">Precisa de uma avaliação mais completa?</p>
              <p className="text-xs text-muted-foreground mb-2">
                Use nossa triagem inteligente para obter recomendações personalizadas
              </p>
              <Button
                onClick={onTriageClick}
                size="sm"
                className="h-8 text-xs bg-[#3B82F6] hover:bg-[#3B82F6]/90"
              >
                <Stethoscope className="w-3 h-3 mr-1.5" />
                Iniciar triagem
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Attached Files Preview */}
      {attachedFiles.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {attachedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-muted px-3 py-2 rounded-lg"
            >
              <Paperclip className="w-3 h-3" />
              <span className="text-sm truncate max-w-[150px]">{file.name}</span>
              <button
                onClick={() => removeFile(index)}
                className="ml-1 text-muted-foreground hover:text-foreground"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="relative bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <Textarea
          id="ai-textarea"
          ref={textareaRef}
          placeholder={placeholder}
          className={cn(
            "w-full resize-none border-none bg-transparent",
            "text-base text-foreground placeholder:text-muted-foreground",
            "px-5 py-4 pr-32 rounded-2xl leading-[1.4]",
            "transition-all focus-visible:ring-0 focus-visible:ring-offset-0"
          )}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            adjustHeight();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        {/* Icon Buttons */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          {/* Voice Recording */}
          <button
            type="button"
            onClick={handleVoiceRecord}
            className={cn(
              "p-2 rounded-full transition-colors",
              isRecording
                ? "bg-[#EF4444] text-white animate-pulse"
                : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground"
            )}
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Camera (Mobile Only) */}
          {isMobile && (
            <>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={cameraInputRef}
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="p-2 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Camera className="w-4 h-4" />
              </button>
            </>
          )}

          {/* File Upload Popover */}
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className="p-2 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Upload className="w-4 h-4" />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-60 p-4" align="end">
              <p className="mb-3">Enviar arquivos</p>
              <input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip className="w-4 h-4" />
                  Escolher arquivos
                </Button>
                {isMobile && (
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2"
                    onClick={() => cameraInputRef.current?.click()}
                  >
                    <Camera className="w-4 h-4" />
                    Tirar foto
                  </Button>
                )}
              </div>
            </PopoverContent>
          </Popover>

          {/* Send Button */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!inputValue.trim() && attachedFiles.length === 0}
            className={cn(
              "p-2 rounded-full transition-colors",
              inputValue.trim() || attachedFiles.length > 0
                ? "bg-[#3B82F6] text-white hover:bg-[#3B82F6]/90"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            <SendHorizonal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

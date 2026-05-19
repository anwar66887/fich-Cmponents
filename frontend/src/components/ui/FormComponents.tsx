import React, { useState } from 'react';
import { Pressable, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

// ═══════════════════════════════════════════
// MODAL HEADER — título + botón X
// ═══════════════════════════════════════════

interface ModalHeaderProps {
  title: string;
  onClose?: () => void;
  onBack?: () => void;
}

export function ModalHeader({ title, onClose, onBack }: ModalHeaderProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' }}>
      {onBack && (
        <Pressable onPress={onBack} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, marginRight: 12 })} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="arrow-back" size={16} color="#64748B" />
          </View>
        </Pressable>
      )}
      <AppText variant="titleMD" tone="default" className="font-bold flex-1">{title}</AppText>
      {onClose && (
        <Pressable onPress={onClose} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="close" size={18} color="#64748B" />
          </View>
        </Pressable>
      )}
    </View>
  );
}

// ═══════════════════════════════════════════
// STEP INDICATOR — pasos 1 / 2 / 3
// ═══════════════════════════════════════════

interface StepIndicatorProps {
  steps: string[];
  current: number;
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 20, paddingVertical: 16 }}>
      {steps.map((label, i) => {
        const done   = i < current;
        const active = i === current;
        return (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 0 }}>
            <View style={{ alignItems: 'center', gap: 4 }}>
              <View style={{
                width: 28, height: 28, borderRadius: 14,
                backgroundColor: done || active ? '#E89851' : '#E2E8F0',
                alignItems: 'center', justifyContent: 'center',
                borderWidth: active ? 2 : 0, borderColor: '#fdba74',
              }}>
                {done
                  ? <Ionicons name="checkmark" size={14} color="white" />
                  : <AppText variant="caption" style={{ color: active ? 'white' : '#94A3B8', fontWeight: 'bold', fontSize: 11 }}>{String(i + 1)}</AppText>
                }
              </View>
              <AppText variant="caption" style={{ color: active ? '#E89851' : done ? '#E89851' : '#94A3B8', fontSize: 9, fontWeight: active ? '600' : '400', textAlign: 'center', width: 60 }} numberOfLines={2}>
                {label}
              </AppText>
            </View>
            {i < steps.length - 1 && (
              <View style={{ flex: 1, height: 1.5, backgroundColor: done ? '#E89851' : '#E2E8F0', marginBottom: 14, marginHorizontal: 4 }} />
            )}
          </View>
        );
      })}
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM SECTION — título de sección
// ═══════════════════════════════════════════

interface FormSectionProps {
  title: string;
  icon?: string;
}

export function FormSection({ title, icon }: FormSectionProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 8, paddingBottom: 4 }}>
      {icon && (
        <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name={icon as any} size={15} color="#E89851" />
        </View>
      )}
      <AppText variant="titleMD" tone="default" className="font-bold">{title}</AppText>
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM FIELD — label + input con icono
// ═══════════════════════════════════════════

interface FormFieldProps extends Omit<TextInputProps, 'className'> {
  label: string;
  required?: boolean;
  leftIcon?: string;
  errorText?: string;
}

export function FormField({ label, required = false, leftIcon, errorText, ...props }: FormFieldProps) {
  const [focused, setFocused] = useState(false);
  const hasError = Boolean(errorText);

  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
        {required && <AppText variant="caption" style={{ color: '#ef4444' }}>{'*'}</AppText>}
      </View>
      <View style={{
        flexDirection: 'row', alignItems: 'center',
        height: 44, paddingHorizontal: 12, gap: 8,
        borderRadius: 10, borderWidth: 1,
        borderColor: hasError ? '#ef4444' : focused ? '#E89851' : '#E2E8F0',
        backgroundColor: '#FFFFFF',
      }}>
        {leftIcon && <Ionicons name={leftIcon as any} size={16} color="#94A3B8" />}
        <TextInput
          {...props}
          onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
          onBlur={(e)  => { setFocused(false); props.onBlur?.(e); }}
          style={{ flex: 1, fontSize: 14, color: '#0F172A', fontFamily: 'Inter' }}
          placeholderTextColor="#CBD5E1"
        />
      </View>
      {hasError && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="alert-circle-outline" size={12} color="#ef4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      )}
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM TEXTAREA — área de texto multilinea
// ═══════════════════════════════════════════

interface FormTextareaProps {
  label: string;
  required?: boolean;
  placeholder?: string;
  value?: string;
  onChangeText?: (v: string) => void;
  rows?: number;
}

export function FormTextarea({ label, required = false, placeholder, value, onChangeText, rows = 3 }: FormTextareaProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
        {required && <AppText variant="caption" style={{ color: '#ef4444' }}>{'*'}</AppText>}
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        multiline
        numberOfLines={rows}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          borderWidth: 1,
          borderColor: focused ? '#E89851' : '#E2E8F0',
          borderRadius: 10,
          padding: 12,
          fontSize: 14,
          color: '#0F172A',
          fontFamily: 'Inter',
          backgroundColor: '#FFFFFF',
          textAlignVertical: 'top',
          minHeight: rows * 24,
        }}
        placeholderTextColor="#CBD5E1"
      />
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM ROW — dos columnas
// ═══════════════════════════════════════════

interface FormRowProps {
  children: React.ReactNode;
  gap?: number;
}

export function FormRow({ children, gap = 12 }: FormRowProps) {
  return (
    <View style={{ flexDirection: 'row', gap }}>
      {React.Children.map(children, (child) => (
        <View style={{ flex: 1 }}>{child}</View>
      ))}
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM SELECT — dropdown simple
// ═══════════════════════════════════════════

interface FormSelectProps {
  label: string;
  value?: string;
  placeholder?: string;
  required?: boolean;
  leftIcon?: string;
  onPress?: () => void;
  errorText?: string;
}

export function FormSelect({ label, value, placeholder = 'Seleccionar', required = false, leftIcon, onPress, errorText }: FormSelectProps) {
  const hasError = Boolean(errorText);
  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
        {required && <AppText variant="caption" style={{ color: '#ef4444' }}>{'*'}</AppText>}
      </View>
      <View style={{ borderRadius: 10, borderWidth: 1, borderColor: hasError ? '#ef4444' : '#E2E8F0', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
        <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 44, paddingHorizontal: 12, gap: 8 }}>
            {leftIcon && <Ionicons name={leftIcon as any} size={16} color="#94A3B8" />}
            <AppText variant="caption" style={{ flex: 1, color: value ? '#0F172A' : '#CBD5E1' }}>
              {value ?? placeholder}
            </AppText>
            <Ionicons name="chevron-down" size={14} color="#94A3B8" />
          </View>
        </Pressable>
      </View>
      {hasError && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="alert-circle-outline" size={12} color="#ef4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      )}
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM DATE PICKER — fecha con icono calendario
// ═══════════════════════════════════════════

interface FormDatePickerProps {
  label: string;
  value?: string;
  required?: boolean;
  onPress?: () => void;
  errorText?: string;
}

export function FormDatePicker({ label, value, required = false, onPress, errorText }: FormDatePickerProps) {
  const hasError = Boolean(errorText);
  return (
    <View style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
        {required && <AppText variant="caption" style={{ color: '#ef4444' }}>{'*'}</AppText>}
      </View>
      <View style={{ borderRadius: 10, borderWidth: 1, borderColor: hasError ? '#ef4444' : '#E2E8F0', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
        <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', height: 44, paddingHorizontal: 12, gap: 8 }}>
            <Ionicons name="calendar-outline" size={16} color="#E89851" />
            <AppText variant="caption" style={{ flex: 1, color: value ? '#0F172A' : '#CBD5E1' }}>
              {value ?? 'Seleccionar fecha'}
            </AppText>
            <Ionicons name="chevron-down" size={14} color="#94A3B8" />
          </View>
        </Pressable>
      </View>
      {hasError && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="alert-circle-outline" size={12} color="#ef4444" />
          <AppText variant="caption" tone="danger">{errorText}</AppText>
        </View>
      )}
    </View>
  );
}

// ═══════════════════════════════════════════
// WORK TYPE SELECTOR — Presencial / Remoto / Híbrido
// ═══════════════════════════════════════════

export type WorkType = 'presencial' | 'remoto' | 'hibrido';

const workTypes: { key: WorkType; label: string; icon: string }[] = [
  { key: 'presencial', label: 'Presencial', icon: 'business-outline'  },
  { key: 'remoto',     label: 'Remoto',     icon: 'home-outline'      },
  { key: 'hibrido',    label: 'Hibrido',    icon: 'git-merge-outline' },
];

interface WorkTypeSelectorProps {
  value?: WorkType;
  onChange?: (v: WorkType) => void;
  label?: string;
}

export function WorkTypeSelector({ value, onChange, label = 'Tipo de Trabajo' }: WorkTypeSelectorProps) {
  return (
    <View style={{ gap: 6 }}>
      <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {workTypes.map((opt) => {
          const isActive = opt.key === value;
          return (
            <View key={opt.key} style={{ flex: 1, borderRadius: 10, borderWidth: 1, borderColor: isActive ? '#E89851' : '#E2E8F0', backgroundColor: isActive ? '#FFF7ED' : '#FFFFFF', overflow: 'hidden' }}>
              <Pressable onPress={() => onChange?.(opt.key)} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
                <View style={{ alignItems: 'center', paddingVertical: 10, gap: 4 }}>
                  <Ionicons name={opt.icon as any} size={18} color={isActive ? '#E89851' : '#94A3B8'} />
                  <AppText variant="caption" style={{ color: isActive ? '#92400e' : '#94A3B8', fontSize: 11 }} className="font-semibold">
                    {opt.label}
                  </AppText>
                </View>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM PHOTO UPLOAD — subir foto / logo
// ═══════════════════════════════════════════

interface FormPhotoUploadProps {
  label?: string;
  hasPhoto?: boolean;
  onPress?: () => void;
}

export function FormPhotoUpload({ label = 'Subir foto', hasPhoto = false, onPress }: FormPhotoUploadProps) {
  return (
    <View style={{ gap: 4 }}>
      <AppText variant="caption" tone="muted" className="font-semibold">{label}</AppText>
      <View style={{ borderRadius: 10, borderWidth: 1, borderStyle: 'dashed', borderColor: hasPhoto ? '#fdba74' : '#E2E8F0', backgroundColor: hasPhoto ? '#FFF7ED' : '#F8FAFC', overflow: 'hidden' }}>
        <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 }}>
            <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: hasPhoto ? '#FFF7ED' : '#F1F5F9', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={hasPhoto ? 'image' : 'cloud-upload-outline'} size={18} color={hasPhoto ? '#E89851' : '#94A3B8'} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="caption" tone={hasPhoto ? 'primary' : 'muted'} className="font-semibold">
                {hasPhoto ? 'Foto cargada' : label}
              </AppText>
              <AppText variant="caption" tone="muted" style={{ fontSize: 10 }}>
                {hasPhoto ? 'Pulsa para cambiar' : 'PNG, JPG hasta 5MB'}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={14} color="#94A3B8" />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// EMPLOYEE SUMMARY CARD — resumen final
// ═══════════════════════════════════════════

interface EmployeeSummaryItem {
  label: string;
  value: string;
}

interface EmployeeSummaryCardProps {
  name: string;
  photoUri?: string;
  items: EmployeeSummaryItem[];
}

export function EmployeeSummaryCard({ name, photoUri, items }: EmployeeSummaryCardProps) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  return (
    <View style={{ borderRadius: 14, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: '#FFF7ED', borderBottomWidth: 1, borderBottomColor: '#FED7AA' }}>
        <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#E89851', alignItems: 'center', justifyContent: 'center' }}>
          <AppText variant="bodySM" style={{ color: 'white', fontWeight: 'bold' }}>{initials}</AppText>
        </View>
        <AppText variant="bodySM" tone="default" className="font-bold">{name}</AppText>
      </View>
      <View style={{ padding: 14, gap: 8 }}>
        {items.map((item, i) => (
          <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <AppText variant="caption" tone="muted" className="font-medium">{item.label}</AppText>
            <AppText variant="caption" tone="default" className="font-semibold">{item.value}</AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

// ═══════════════════════════════════════════
// FORM ACTIONS — botones Cancelar + Siguiente
// ═══════════════════════════════════════════

interface FormActionsProps {
  onCancel?: () => void;
  onSubmit?: () => void;
  cancelLabel?: string;
  submitLabel?: string;
  loading?: boolean;
  disabled?: boolean;
  showBack?: boolean;
  onBack?: () => void;
}

export function FormActions({
  onCancel, onSubmit,
  cancelLabel = 'Cancelar',
  submitLabel = 'Siguiente',
  loading = false, disabled = false,
  showBack = false, onBack,
}: FormActionsProps) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#F1F5F9' }}>

      {/* Cancelar / Atrás */}
      <View style={{ flex: 1, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', overflow: 'hidden' }}>
        <Pressable onPress={showBack ? onBack : onCancel} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, gap: 6 }}>
            {showBack && <Ionicons name="arrow-back" size={15} color="#64748B" />}
            <AppText variant="caption" tone="muted" style={{ fontWeight: 'bold', fontSize: 14 }}>
              {showBack ? 'Atras' : cancelLabel}
            </AppText>
          </View>
        </Pressable>
      </View>

      {/* Siguiente / Submit */}
      <View style={{ flex: 1, borderRadius: 12, backgroundColor: loading || disabled ? '#94A3B8' : '#0F172A', overflow: 'hidden' }}>
        <Pressable onPress={onSubmit} disabled={loading || disabled} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, gap: 6 }}>
            <AppText variant="caption" style={{ color: 'white', fontWeight: 'bold', fontSize: 14 }}>
              {loading ? 'Cargando...' : submitLabel}
            </AppText>
            {!loading && <Ionicons name="arrow-forward" size={15} color="white" />}
          </View>
        </Pressable>
      </View>

    </View>
  );
}
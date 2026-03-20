import { Select as AntdSelect, SelectProps } from 'antd';
import { FC, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { DeleteOutlined } from '@ant-design/icons';
import { DefaultOptionType, LabeledValue } from 'antd/lib/select';
import { InputMask } from './InputMask';
import { MF_NAME } from '@/shared/base.constants';

export type TSelectProps = {
  placeholder?: string;
  defaultValue?: string | string[] | number | number[] | LabeledValue | LabeledValue[];
  options?: { value: string | number; label: string | number }[];
  value?: string | number | (string | number)[];
  onChange?: (value: string, option?: DefaultOptionType | DefaultOptionType[]) => void;
  antdSelectProps?: SelectProps;
  disabled?: boolean;
  clear?: () => void;
  maskValue?: string;
  unclearable?: boolean;
  popupMatchSelectWidth?: number;
  withoutMask?: boolean;
};

export const Select: FC<TSelectProps> = ({
  antdSelectProps,
  defaultValue,
  onChange,
  options,
  placeholder,
  value,
  disabled,
  maskValue,
  popupMatchSelectWidth,
  clear,
  unclearable,
  withoutMask
}) => {
  const selectRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<boolean>(false);
  useEffect(() => {
    const handleWindow = (e: any) => {
      if (!open || !dropdownRef.current || !selectRef.current) return;
      if (!selectRef?.current?.contains(e.target as Node) && !dropdownRef?.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (!open && window) return () => window.removeEventListener('click', handleWindow);

    if (window) {
      window.addEventListener('click', handleWindow);
    }
    return () => window.removeEventListener('click', handleWindow);
  }, [open, dropdownRef, selectRef]);

  useEffect(() => {
    if (open && selectRef.current) {
      const searchInput = selectRef.current.querySelector('input');
      if (searchInput) {
        setTimeout(() => {
          searchInput.focus();
        }, 100);
      }
    }
  }, [open]);
  const handleBlur = () => {
    setOpen(false);
  };

  return (
    <CustomSelectContainer $hasValue={!!(value || defaultValue)} ref={selectRef} $withoutMask={withoutMask}>
      {!withoutMask && (
        <InputMask
          label={placeholder}
          value={value || (defaultValue as string) ? (maskValue as string) : ''}
          onClick={() => {
            if (disabled) return;
            setOpen(!open);
          }}
          disabled={open}
        >
          {!!(value || defaultValue) && !unclearable && (
            <DeleteOutlined
              style={{
                position: 'relative',
                zIndex: '999',
                background: '#ffffff !important',
                pointerEvents: 'all'
              }}
              onClick={(e) => {
                e.stopPropagation();
                clear?.();
              }}
            />
          )}
        </InputMask>
      )}
      <AntdSelect
        onBlur={handleBlur}
        value={value}
        disabled={disabled}
        defaultValue={defaultValue}
        options={options}
        open={open}
        onClick={() => {
          if (!open) setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        popupRender={(menu) => <DropdownRender ref={dropdownRef}>{menu}</DropdownRender>}
        onChange={(value, option) => {
          onChange?.(value, option);
          if (antdSelectProps?.mode !== 'multiple') setOpen(false);
        }}
        popupMatchSelectWidth={popupMatchSelectWidth}
        {...antdSelectProps}
      />
    </CustomSelectContainer>
  );
};

const CustomSelectContainer = styled.div<{ $hasValue: boolean; $withoutMask?: boolean }>`
  && {
    .pricing-select-selection-item-content {
      max-width: 95px;
    }
    position: relative;
    width: 100%;
    ${({ $hasValue, $withoutMask }) =>
      $hasValue &&
      !$withoutMask &&
      `
    .${MF_NAME}-select-selection-item {
      visibility: hidden;
    }
  `}
    .${MF_NAME}-select {
      align-items: center;
      width: 100%;
      &:not(.${MF_NAME}-select-disabled):hover .${MF_NAME}-select-selector {
        border-color: var(--clr-ink) !important;
      }
      &-selection-item {
        padding-left: 4px;
        text-align: left;
        font-size: 12px;
        font-weight: 600;
      }

      &-multiple .${MF_NAME}-select-selection-item {
        display: none;
      }
      &-focused {
        .${MF_NAME}-select-selector {
          border-color: var(--clr-ink) !important;
          box-shadow: none !important;
        }
      }
      &-selection-placeholder {
        font-size: 14px;
      }
    }
  }
`;

const DropdownRender = styled.div`
  && {
    color: #6f6f70;
    font-size: 12px;
    font-weight: 1.5rem;
    .${MF_NAME}-select-item-option {
      border-bottom: 1px solid var(--clr-line-border);
      padding-bottom: 0.75rem;
      padding-top: 0.75rem;
      font-size: 12px;
    }
    .${MF_NAME}-select-item-option-active {
      background: #7581951f;
    }
    .${MF_NAME}-select-item-option-selected {
      background: var(--clr-positive-weak);
      font-weight: 600;
    }
  }
`;

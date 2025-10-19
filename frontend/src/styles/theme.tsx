import { createTheme } from '@mui/material/styles';
import { esES } from '@mui/material/locale';

export const baseFontStyleXXS = {
  fontSize: '0.75rem',
  fontFamily: 'var(--font-family)'
};

export const baseFontStyleXS = {
  fontSize: '0.875rem',
  fontFamily: 'var(--font-family)'
};

export const baseFontStyleXSLight = {
  ...baseFontStyleXS,
  fontWeight: 400,
};

export const baseFontStyleXSSemiBold = {
  ...baseFontStyleXS,
  fontWeight: 500,
};

export const baseFontStyleXSBold = {
  ...baseFontStyleXS,
  fontWeight: 600,
};

export const baseFontStyleXSExtraBold = {
  ...baseFontStyleXS,
  fontWeight: 800,
};

export const baseFontStyleS = {
  fontSize: '1rem',
  fontFamily: 'var(--font-family)'
};

export const baseFontStyleM = {
  fontSize: '1.125rem',
  fontFamily: 'var(--font-family)'
};

export const baseFontStyleL = {
  fontSize: '1.25rem',
  fontFamily: 'var(--font-family)'
};

export const baseFontStyleXL = {
  fontSize: '1.5rem',
  fontFamily: 'var(--font-family)'
};

export const textFieldBase = {
  ...baseFontStyleXXS,
};

export const emptyTitleBase = {
  ...baseFontStyleM,
  fontWeight: 700,
  lineHeight: '2rem',
  letterSpacing: '0.0125rem',
  textAlign: 'center',
};

export const emptyDescriptionBase = {
  ...baseFontStyleS,
  lineHeight: '1.375rem',
};

export const listMenuItemsBase = {
  ...baseFontStyleXS,
  lineHeight: '1.125rem',
  letterSpacing: '0.0125rem',
};

const customTheme = {
  typography: {
    allVariants: {
      textTransform: 'none',
    },
    actionButton: {
      ...baseFontStyleXSSemiBold,
      lineHeight: '1.5rem',
      letterSpacing: '0.03125rem',
    },
    title: {
      ...baseFontStyleXL,
      lineHeight: '2rem',
      fontWeight: 500,
    },
    modalTitle: {
      ...baseFontStyleM,
      lineHeight: '1.5rem',
      fontWeight: 600,
      letterSpacing: '0.00225rem',
    },
    modalContent: {
      ...baseFontStyleM,
      lineHeight: '1.5rem',
      fontWeight: 500,
      letterSpacing: '0.00225rem',
    },
    titleTop: {
      ...baseFontStyleM,
      fontWeight: 600,
      lineHeight: '1.5rem',
      letterSpacing: '0.00225rem',
    },
    titleTopBold: {
      ...baseFontStyleM,
      fontWeight: 700,
      lineHeight: '1.5rem',
      letterSpacing: '0.00225rem',
    },
    titleS: {
      ...baseFontStyleXSLight,
      lineHeight: '1.25rem',
      letterSpacing: '0.025rem',
    },
    titleTwo: {
      ...baseFontStyleXL,
      fontWeight: 600,
      lineHeight: '2rem',
      letterSpacing: '0.013rem',
    },
    titleThree: {
      ...baseFontStyleS,
      fontWeight: 600,
      lineHeight: '2rem',
      letterSpacing: '0.013rem',
    },
    textfield: {
      ...baseFontStyleXS,
      lineHeight: '1.25rem',
    },
    textFieldSmall: {
      ...textFieldBase,
    },
    textFieldBoldSmall: {
      ...textFieldBase,
      fontWeight: 600,
    },
    textFieldCompact: {
      ...textFieldBase,
      lineHeight: 'normal',
    },
    textfieldBig: {
      ...baseFontStyleM,
      lineHeight: '1.5rem',
      fontWeight: 500,
    },
    labelBig: {
      ...baseFontStyleXSSemiBold,
      lineHeight: '1.25rem',
    },
    labelSm: {
      ...baseFontStyleXSLight,
      lineHeight: '1.25rem',
    },
    inputLight: {
      ...baseFontStyleXSLight,
      lineHeight: '1.25rem',
      letterSpacing: '0.007rem',
    },
    content: {
      ...baseFontStyleS,
      fontWeight: 400,
      color: '#070707',
      lineHeight: '1.5rem',
      letterSpacing: '0.03125rem',
    },
    filtersTitle: {
      fontWeight: 700,
      fontSize: '0.75rem',
      lineHeight: '1.25rem',
      letterSpacing: '0.025rem',
    },
    emptyTitleWSPreLine: {
      ...emptyTitleBase,
      whiteSpace: 'pre-line',
    },
    emptyDescriptionWSPreLine: {
      ...emptyDescriptionBase,
      whiteSpace: 'pre-line',
    },
    roundedNumber: {
      ...baseFontStyleXS,
      letterSpacing: '0.01375rem',
      textTransform: 'uppercase',
      color: '#FFFFFF',
      fontWeight: 'normal',
      lineHeight: '1.25rem',
    },
    listMenuItems: {
      ...listMenuItemsBase,
      fontWeight: 500,
    },
    listMenuItemsLight: {
      ...listMenuItemsBase,
      fontWeight: 400,
    },
    chartCardTitle: {
      ...baseFontStyleL,
      fontWeight: '700',
      lineHeight: '1.25rem',
    },
    labelCompact: {
      ...baseFontStyleXSBold,
      lineHeight: '1rem',
    },
    fadedText: {
      ...baseFontStyleS,
      lineHeight: 'normal',
      opacity: 0.7,
    },
    titleLg: {
      fontSize: '1.75rem',
      fontWeight: '700',
      letterSpacing: '0.0625rem',
      lineHeight: 'normal',
    },
    inputLabelText: {
      ...baseFontStyleXSLight,
      letterSpacing: '0.00656rem',
      lineHeight: '1.25rem',
    },
    formLabel: {
      fontWeight: 400,
      color: '#070707',
    },
    incidenceColumnText: {
      ...baseFontStyleXSLight,
      lineHeight: '1.25rem',
      letterSpacing: '0.016rem',
    },
    logoText: {
      fontSize: '0.908rem',
      fontWeight: '500',
      lineHeight: '1.188rem',
      letterSpacing: '0.028rem',
    },
    pageTitle: {
      ...baseFontStyleXL,
      fontWeight: 600,
      fontStyle: 'normal',
      lineHeight: '2rem',
      letterSpacing: '0.013rem',
    },
    dashboardBody: {
      ...baseFontStyleXL,
      letterSpacing: '-0.00713rem',
      lineHeight: '1.758rem',
    },
    dashboardNotification: {
      ...baseFontStyleXSBold,
      component: 'span',
      lineHeight: '1.25rem',
    },
    notificationHeader: {
      ...baseFontStyleXSBold,
      lineHeight: '1.25rem',
      letterSpacing: '0.016rem',
    },
    deviceNotAvailableErrorXL: {
      ...baseFontStyleL,
      fontWeight: '600',
      lineHeight: '1.875rem',
    },
    deviceNotAvailableErrorL: {
      ...baseFontStyleS,
      fontWeight: '400',
      lineHeight: '1.25rem',
    },
    deviceNotAvailableErrorM: {
      ...baseFontStyleS,
      fontWeight: '700',
      lineHeight: '1.25rem',
    },
    textXsExtraBold: {
      ...baseFontStyleXSExtraBold,
      lineHeight: '1.375rem',
    },
    textXXSLight: {
      ...baseFontStyleXXS,
      fontWeight: 400,
      lineHeight: '1rem',
    },
  },
} as const;

type CustomTheme = {
  [Key in keyof typeof customTheme]: (typeof customTheme)[Key];
};

declare module '@mui/material/styles' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Theme extends CustomTheme {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface ThemeOptions extends CustomTheme {}
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    actionButton: true;
    title: true;
    titleTop: true;
    titleTwo: true;
    textfield: true;
    labelBig: true;
    titleS: true;
    labelMedium: true;
    labelSmall: true;
    inputLight: true;
    content: true;
    sectionLabel: true;
    filtersTitle: true;
    titleDisabled: true;
    roundedNumber: true;
    listMenuItems: true;
    modalTitle: true;
    modalContent: true;
    labelSm: true;
    textfieldBig: true;
    titleThree: true;
    titleTopBold: true;
    chartCardTitle: true;
    labelCompact: true;
    fadedText: true;
    titleLg: true;
    textFieldSmall: true;
    textFieldBoldSmall: true;
    textFieldCompact: true;
    emptyTitleWSPreLine: true;
    emptyDescriptionWSPreLine: true;
    listMenuItemsLight: true;
    inputLabelText: true;
    formLabel: true;
    incidenceColumnText: true;
    logoText: true;
    errorTextXL: true;
    errorTextM: true;
    pageTitle: true;
    dashboardBody: true;
    dashboardNotification: true;
    notificationHeader: true;
    deviceNotAvailableErrorXL: true;
    deviceNotAvailableErrorL: true;
    deviceNotAvailableErrorM: true;
    textXsExtraBold: true;
    textXXSLight: true;
  }
}

// eslint-disable-next-line react-refresh/only-export-components
export default createTheme(customTheme, esES);
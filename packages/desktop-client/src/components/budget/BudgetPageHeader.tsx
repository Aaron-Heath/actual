// @ts-strict-ignore
import React, { memo } from 'react';
import { useTranslation } from 'react-i18next';

import {
  SvgCheveronLeft,
  SvgCheveronRight,
} from '@actual-app/components/icons/v1';
import { SvgCalendar } from '@actual-app/components/icons/v2';
import { theme } from '@actual-app/components/theme';
import { View } from '@actual-app/components/view';
import * as monthUtils from '@actual-app/core/shared/months';

import { Link } from '#components/common/Link';
import { useLocale } from '#hooks/useLocale';

type BudgetPageHeaderProps = {
  startMonth: string;
  onMonthSelect: (month: string) => void;
  numMonths: number;
};

export const BudgetPageHeader = memo<BudgetPageHeaderProps>(
  ({ startMonth, onMonthSelect, numMonths }) => {
    const { t } = useTranslation();
    const locale = useLocale();
    const currentMonth = monthUtils.currentMonth();

    const endMonth = monthUtils.addMonths(startMonth, numMonths - 1);
    const displayText =
      numMonths === 1
        ? monthUtils.format(startMonth, 'MMMM yyyy', locale)
        : `${monthUtils.format(startMonth, 'MMM', locale)} - ${monthUtils.format(endMonth, 'MMM yyyy', locale)}`;

    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: 5,
          paddingTop: 5,
          paddingBottom: 8,
          flexShrink: 0,
        }}
      >
        <Link
          variant="button"
          buttonVariant="bare"
          onPress={() => onMonthSelect(currentMonth)}
          style={{
            padding: '4px 6px',
            marginRight: 4,
          }}
        >
          <View title={t('Today')}>
            <SvgCalendar
              style={{
                width: 14,
                height: 14,
                color: theme.pageTextSubdued,
              }}
            />
          </View>
        </Link>
        <Link
          variant="button"
          buttonVariant="bare"
          onPress={() => onMonthSelect(monthUtils.prevMonth(startMonth))}
          style={{
            padding: '4px 6px',
          }}
        >
          <View title={t('Previous month')}>
            <SvgCheveronLeft
              style={{
                width: 14,
                height: 14,
                color: theme.pageTextSubdued,
              }}
            />
          </View>
        </Link>
        <View
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: theme.pageText,
            padding: '0 8px',
            minWidth: 140,
            textAlign: 'center',
          }}
        >
          {displayText}
        </View>
        <Link
          variant="button"
          buttonVariant="bare"
          onPress={() => onMonthSelect(monthUtils.nextMonth(startMonth))}
          style={{
            padding: '4px 6px',
          }}
        >
          <View title={t('Next month')}>
            <SvgCheveronRight
              style={{
                width: 14,
                height: 14,
                color: theme.pageTextSubdued,
              }}
            />
          </View>
        </Link>
      </View>
    );
  },
);

BudgetPageHeader.displayName = 'BudgetPageHeader';

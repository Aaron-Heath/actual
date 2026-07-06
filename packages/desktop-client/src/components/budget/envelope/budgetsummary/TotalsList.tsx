import React from 'react';
import type { ReactNode } from 'react';
import type { CSSProperties } from 'react';
import { Trans } from 'react-i18next';

import { AlignedText } from '@actual-app/components/aligned-text';
import { Block } from '@actual-app/components/block';
import { styles } from '@actual-app/components/styles';
import { Tooltip } from '@actual-app/components/tooltip';
import { View } from '@actual-app/components/view';

import { EnvelopeCellValue } from '#components/budget/envelope/EnvelopeBudgetComponents';
import { CellValueText } from '#components/spreadsheet/CellValue';
import { useFormat } from '#hooks/useFormat';
import type { FormatType } from '#hooks/useFormat';
import { envelopeBudget } from '#spreadsheet/bindings';

/**
 * Creates a formatter that displays values with explicit +/- signs.
 * Uses Math.abs to avoid double-negative display (e.g., "--$0.00").
 *
 * @param format - The format function from useFormat hook
 * @param invert - If true, shows '-' for positive and '+' for negative
 */
function makeSignedFormatter(
  format: ReturnType<typeof useFormat>,
  invert = false,
) {
  return (value: number, type?: FormatType) => {
    const v = format(Math.abs(value), type);
    if (value === 0) {
      return '-' + v;
    }
    const isPositive = value > 0;
    return invert
      ? isPositive
        ? '-' + v
        : '+' + v
      : isPositive
        ? '+' + v
        : '-' + v;
  };
}

type TotalsListProps = {
  prevMonthName: string;
  style?: CSSProperties;
};

type TotalsListItemProps = {
  value: ReactNode;
  label: ReactNode;
};

function TotalsListItem({ value, label }: TotalsListItemProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        flex: 1,
        lineHeight: 1.5,
        justifyContent: 'center',
        alignItems: 'baseline',
        minWidth: 0,
      }}
    >
      <View
        style={{
          textAlign: 'right',
          marginRight: 8,
          minWidth: 50,
        }}
      >
        {value}
      </View>
      <View style={{ minWidth: 0 }}>
        <Block>{label}</Block>
      </View>
    </View>
  );
}

export function TotalsList({ prevMonthName, style }: TotalsListProps) {
  const format = useFormat();
  const signedFormatter = makeSignedFormatter(format);
  const invertedSignedFormatter = makeSignedFormatter(format, true);

  const availableFundsValue = (
    <Tooltip
      style={{ ...styles.tooltip, lineHeight: 1.5, padding: '6px 10px' }}
      content={
        <>
          <AlignedText
            left="Income:"
            right={
              <EnvelopeCellValue
                binding={envelopeBudget.totalIncome}
                type="financial"
              />
            }
          />
          <AlignedText
            left="From Last Month:"
            right={
              <EnvelopeCellValue
                binding={envelopeBudget.fromLastMonth}
                type="financial"
              />
            }
          />
        </>
      }
      placement="bottom end"
    >
      <EnvelopeCellValue
        binding={envelopeBudget.incomeAvailable}
        type="financial"
      >
        {props => <CellValueText {...props} style={{ fontWeight: 600 }} />}
      </EnvelopeCellValue>
    </Tooltip>
  );

  return (
    <View
      style={{
        gap: 6,
        ...styles.smallText,
        ...style,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <TotalsListItem
          value={availableFundsValue}
          label={<Trans>Available funds</Trans>}
        />
        <TotalsListItem
          value={
            <EnvelopeCellValue
              binding={envelopeBudget.lastMonthOverspent}
              type="financial"
            >
              {props => (
                <CellValueText
                  {...props}
                  style={{ fontWeight: 600 }}
                  formatter={signedFormatter}
                />
              )}
            </EnvelopeCellValue>
          }
          label={<Trans>Overspent in {{ prevMonthName }}</Trans>}
        />
      </View>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <TotalsListItem
          value={
            <EnvelopeCellValue
              binding={envelopeBudget.totalBudgeted}
              type="financial"
            >
              {props => (
                <CellValueText
                  {...props}
                  style={{ fontWeight: 600 }}
                  formatter={signedFormatter}
                />
              )}
            </EnvelopeCellValue>
          }
          label={<Trans>Budgeted</Trans>}
        />
        <TotalsListItem
          value={
            <EnvelopeCellValue
              binding={envelopeBudget.forNextMonth}
              type="financial"
            >
              {props => (
                <CellValueText
                  {...props}
                  style={{ fontWeight: 600 }}
                  formatter={invertedSignedFormatter}
                />
              )}
            </EnvelopeCellValue>
          }
          label={<Trans>For next month</Trans>}
        />
      </View>
    </View>
  );
}

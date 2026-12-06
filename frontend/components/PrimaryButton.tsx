import React from 'react';
import { Button, Spinner, styled, GetProps } from 'tamagui';

const StyledButton = styled(Button, {
  backgroundColor: '$button',
  borderColor: '$ink',
  borderWidth: 2,
  borderRadius: '$4',
  height: 56,

  hoverStyle: {
    backgroundColor: '$buttonHover',
  },

  pressStyle: {
    backgroundColor: '$buttonPress',
    borderColor: '$ink',
    scale: 0.98,
  },

  disabledStyle: {
    opacity: 0.5,
  },
});

type Props = GetProps<typeof StyledButton> & {
  loading?: boolean;
};

export function PrimaryButton({ loading, children, ...props }: Props) {
  return (
    <StyledButton disabled={loading || props.disabled} {...props}>
      {loading ? <Spinner color="$textPrimary" /> : children}
    </StyledButton>
  );
}

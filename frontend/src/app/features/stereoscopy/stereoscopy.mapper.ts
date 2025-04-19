// stereoscopy.mapper.ts
import { StereoscopyForm } from '../../api/types';

export function mapStereoscopyFormToDto(form: StereoscopyForm): any {
  const {
    firstStep: {
      fileType,
      borderColor,
      borderColorAlpha,
      borderWidth
    },
    finalStep,
    sideBySide,
    anaglyph,
    wiggleGif
  } = form;

  /* const dto: any = {
    fileType: fileType.value !== 'side-by-side' ? `--${fileType.value}` : '', //side-by-side is empty flag
    outputFilename: `${finalStep.outputFilename}.${finalStep.outputFormat}`,
    border: {
      width: borderWidth,
      color: `${borderColor.r} ${borderColor.g} ${borderColor.b} ${borderColorAlpha}`
    }
  };

  switch (fileType.value) {
    case 'side-by-side':
      dto.mode = `--${sideBySide?.type.value}`;
      dto.squash = sideBySide?.squash ? '-s' : '';
      dto.dividerWidth = (sideBySide?.dividerWidth ?? 0) > 0 ? `--div ${sideBySide?.dividerWidth}` : '';
      break;

    case 'anaglyph':
      dto.method = `-m ${anaglyph?.method}`;
      dto.colorScheme = `--cs ${anaglyph?.colorScheme}`;
      dto.lumaCoding = `--lc ${anaglyph?.lumaCoding}`;
      break;

    case 'wiggle-gif':
      dto.duration = (wiggleGif?.duration ?? 0) > 0 ? `-t ${sideBySide?.dividerWidth}` : '';
      break;
  } */

  const dto: any = {
    fileType: fileType.value,
    outputFormat: finalStep.outputFormat,
    outputFilename: finalStep.outputFilename,
    border: {
      width: borderWidth,
      color: {r: borderColor.r, g: borderColor.g, b: borderColor.b, a: borderColorAlpha}
    }
  };

  switch (fileType.value) {
    case 'side-by-side':
      dto.mode = sideBySide?.type.value;
      dto.squash = sideBySide?.squash ?? false;
      dto.dividerWidth = sideBySide?.dividerWidth ?? 0;
      break;

    case 'anaglyph':
      dto.method = anaglyph?.method;
      dto.colorScheme = anaglyph?.colorScheme;
      dto.lumaCoding = anaglyph?.lumaCoding;
      break;

    case 'wiggle-gif':
      dto.duration = wiggleGif?.duration ?? 1000;
      break;
  }

  return dto;
}

// stereoscopy.mapper.ts
import { StereoscopyForm } from '../../api/types';

export function mapStereoscopyFormToDto(form: StereoscopyForm): any {
  const {
    firstStep: {
      fileType
    },
    finalStep,
    sideBySide,
    anaglyph,
    wiggleGif
  } = form;

  const dto: any = {
    fileType: fileType.value,
    outputFormat: finalStep.outputFormat,
    outputFilename: finalStep.outputFilename
  };

  switch (fileType.value) {
    case 'side-by-side':
      dto.border = {
        width: sideBySide?.borderWidth,
        color: {r: sideBySide?.borderColor.r, g: sideBySide?.borderColor.g, b: sideBySide?.borderColor.b, a: sideBySide?.borderColorAlpha}
      };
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

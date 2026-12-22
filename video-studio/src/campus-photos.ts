import exteriorSign from '../../assets/images/campus/tekmer-exterior-sign.jpg';
import exteriorWide from '../../assets/images/campus/tekmer-exterior-wide.jpg';
import entranceRamp from '../../assets/images/campus/tekmer-entrance-ramp.jpg';
import interiorCorridor from '../../assets/images/campus/tekmer-interior-corridor.jpg';
import coworking from '../../assets/images/campus/tekmer-coworking.jpg';
import teamOffice from '../../assets/images/campus/tekmer-team-office.jpg';

export const CAMPUS_PHOTOS = {
  'tekmer-exterior-sign.jpg': exteriorSign,
  'tekmer-exterior-wide.jpg': exteriorWide,
  'tekmer-entrance-ramp.jpg': entranceRamp,
  'tekmer-interior-corridor.jpg': interiorCorridor,
  'tekmer-coworking.jpg': coworking,
  'tekmer-team-office.jpg': teamOffice
};

export type CampusPhotoFile = keyof typeof CAMPUS_PHOTOS;

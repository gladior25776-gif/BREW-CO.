import site from "../site.config.json";
export default site;
export const hoursText = `${site.hours.days}, ${site.hours.open} to ${site.hours.close}`;
export const year = new Date().getFullYear();

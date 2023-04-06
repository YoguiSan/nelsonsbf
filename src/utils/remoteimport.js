// import SystemJS from 'systemjs';

const { SystemJS } = window;

const RemoteImport = async (url) => (SystemJS.import(url).catch((e) => console.error(e))).default;

export default RemoteImport;

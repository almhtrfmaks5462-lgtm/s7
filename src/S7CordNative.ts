export const invoke = (channel: string, ...args: any[]) => {
    console.log(`[S7Cord] invoke: ${channel}`, args);
    return Promise.resolve(null);
};

export const sendSync = (channel: string, ...args: any[]) => {
    console.log(`[S7Cord] sendSync: ${channel}`, args);
    return null;
};

const S7CordNative = { invoke, sendSync };
export default S7CordNative;

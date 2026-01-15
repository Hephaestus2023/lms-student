export type FileKind = 'file' | 'folder';

export interface IFileResponse {
  name: string;
  type: FileKind;
  children?: IFileResponse[] | null;
}

export interface IFileBase {
  name: string;
  type: FileKind;
  path: string;
  children?: IFileBase[];
}

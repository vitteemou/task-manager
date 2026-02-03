import { baseApi } from '@/shared/api/baseApi';
import { Tag } from '../model/types';

export const tagsApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getTags: builder.query<Tag[], void>({
          query: () => '/tags',
          providesTags: ['Tags'],
        }),
        createTag: builder.mutation<Tag, Omit<Tag, 'id'>>({
            query: (body) => ({
                url: '/tags',
                method: 'POST',
                body
            }),
            invalidatesTags: ['Tags']
        })
    })
});

export const {
    useGetTagsQuery,
    useCreateTagMutation
} = tagsApi;
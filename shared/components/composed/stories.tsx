'use client';

import { Api } from '@/shared/services/api-client';
import { StoryWithRelations } from '@/shared/services/stories';
import React from 'react';
import { cn } from '@/shared/lib/utils';
import { X } from 'lucide-react';
import ReactStories from 'react-insta-stories';
import {Container} from "@/shared/components";

interface Props {
    className?: string;
}

export const Stories: React.FC<Props> = ({ className }) => {
    const [stories, setStories] = React.useState<StoryWithRelations[]>([]);
    const [open, setOpen] = React.useState(false);
    const [selectedStory, setSelectedStory] = React.useState<StoryWithRelations | null>(null);

    React.useEffect(() => {
        async function fetchStories() {
            const data = await Api.stories.getAll();
            setStories(data);
        }

        void fetchStories();
    }, []);

    const onClickStory = (story: StoryWithRelations) => {
        setSelectedStory(story);

        if (story.items.length > 0) {
            setOpen(true);
            document.body.classList.add('no-scroll');
        }
    };

    const closeStory = () => {
        setOpen(false);
        setSelectedStory(null);
        document.body.classList.remove('no-scroll');
    }

    return (
        <>
            <Container className={cn('flex items-center justify-between gap-2 my-10', className)}>
                {stories.length === 0 &&
                    [...Array(6)].map((_, index) => (
                        <div key={index} className="w-[200px] h-[250px] bg-gray-200 rounded-md animate-pulse" />
                    ))}

                {stories.map((story) => (
                    <img
                        key={story.id}
                        onClick={() => onClickStory(story)}
                        className="rounded-md cursor-pointer"
                        height={250}
                        width={200}
                        src={story.previewImageUrl}
                    />
                ))}

                {open && (
                    <div onClick={closeStory} className="fixed left-0 top-0 w-full h-full bg-black/80 flex items-center justify-center z-30">
                        <div className="relative">
                            <button className="absolute -right-10 -top-5 z-30" onClick={closeStory}>
                                <X className="absolute top-0 right-0 w-8 h-8 text-white/50" />
                            </button>

                            <ReactStories
                                onAllStoriesEnd={closeStory}
                                stories={selectedStory?.items.map((item) => ({ url: item.sourceUrl })) || []}
                                defaultInterval={3000}
                                storyContainerStyles={{
                                    borderRadius: '10px',
                                }}
                                storyStyles={{
                                    width: 'auto',
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    margin: 'auto',
                                }}
                            />
                        </div>
                    </div>
                )}
            </Container>
        </>
    );
};

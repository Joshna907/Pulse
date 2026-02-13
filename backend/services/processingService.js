import Video from '../models/Video.js';

/**
 * Simulates video sensitivity analysis
 * @param {string} videoId - The MongoDB ID of the video
 * @param {object} io - The Socket.io server instance
 */
export const startProcessing = async (videoId, io) => {
  try {
    const video = await Video.findById(videoId);
    if (!video) return;

    // Update status to processing
    video.status = 'processing';
    await video.save();

    console.log(`Starting processing for video: ${videoId}`);

    // Notify client: Processing Started
    io.emit(`video_status_${videoId}`, { status: 'processing', progress: 0 });

    // Simulate progress (0% to 100% over 10 seconds)
    let progress = 0;
    const interval = setInterval(async () => {
      progress += 10;
      
      // Emit progress event
      io.emit(`video_status_${videoId}`, { status: 'processing', progress });
      console.log(`Video ${videoId} progress: ${progress}%`);

      if (progress >= 100) {
        clearInterval(interval);
        
        // Randomly flag content for demo purposes (20% chance)
        const isFlagged = Math.random() < 0.2; 
        video.status = isFlagged ? 'flagged' : 'completed';
        await video.save();

        // Final notification
        io.emit(`video_status_${videoId}`, { 
          status: video.status, 
          progress: 100,
          message: isFlagged ? 'Video flagged for sensitivity' : 'Video processed successfully'
        });

        console.log(`Processing complete for ${videoId}. Status: ${video.status}`);
      }
    }, 1000); // 1 second per step

  } catch (error) {
    console.error(`Processing error for ${videoId}:`, error);
  }
};

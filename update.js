module.exports = {
  run: [
    {
      method: "script.stop",
      params: {
        uri: "start.js"
      }
    },
    {
      method: "shell.run",
      params: {
        message: "git pull --ff-only"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull --ff-only"
      }
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: [
          "python -m compileall -q caption_copy.py caption_routes.py captions.py caption_group.py generation_tools.py local_fonts.py production_cast.py production_service.py timeline_arrange.py ace_music.py generation_context.py editor_service.py editor_routes.py editor_jobs.py magia_chat.py magia_connection.py inspector_tools.py agent_connections.py openmagia_mcp.py speed_map.py color_luts.py timeline_previews.py scripts/transcribe_media.py server.py fast_video.py ffprobe_compat.py nle.py h3_prompts.py openmagia_plugins.py yue_prompts.py yue_worker.py yue_generate.py model_readiness.py qwen_image.py h3_image.py continuity_repair.py scripts/patch_h3mlx_registry.py scripts/validate_h3mlx_registry.py",
          "python -m unittest discover -s tests"
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "<b>OpenMagia is up to date.</b><br>Projects, media, models, and settings were preserved."
      }
    }
  ]
}

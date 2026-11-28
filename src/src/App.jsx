                        task.status === "done"
                          ? colors.green
                          : colors.cardLight,
                    }}
                  >
                    {task.status === "done" ? (
                      <Check size={18} />
                    ) : (
                      <Circle size={18} />
                    )}
                  </span>

                  <span>
                    <strong
                      style={{
                        display: "block",
                        textDecoration:
                          task.status === "done"
                            ? "line-through"
                            : "none",
                        color:
                          task.status === "done"
                            ? colors.muted
                            : colors.text,
                      }}
                    >
                      {task.title}
                    </strong>

                    <small
                      style={{
                        display: "block",
                        marginTop: 4,
                        color: colors.muted,
                      }}
                    >
                      Zuständig: {task.assigned_to} · erstellt von{" "}
                      {task.created_by}
                    </small>
                  </span>

                  <span
                    style={{
                      padding: "6px 9px",
                      borderRadius: 999,
                      color: statusColor[task.status],
                      background: colors.cardLight,
                      fontSize: 11,
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {statusText[task.status]}
                  </span>
                </button>
              ))}
            </div>
          )}

          <p
            style={{
              margin: "14px 0 0",
              color: colors.muted,
              fontSize: 12,
              textAlign: "center",
            }}
          >
            Auf eine Aufgabe tippen, um den Status weiterzuschalten.
          </p>
        </section>
      </div>
    </main>
  );
}

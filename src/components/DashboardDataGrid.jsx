import { DataGrid, useGridApiRef } from '@mui/x-data-grid';
import { useState, useEffect } from 'react';
import useSWR from 'swr';

function DashboardDataGrid({ rowSelection=true, rows, columns, receiverFn, receiverRowSelectionFn, checkboxSelection = true, rowSelectionHandlerFn, refreshInterval=5000, pageSize=100, fetcherLink, fetcherFn }) {

    const apiRef = useGridApiRef();

    const [paginationModel, setPaginationModel] = useState({
        pageSize: pageSize,
        page: 0,
    });

    const [link, setNewLink] = useState("");

    useEffect(() => {

        if (fetcherLink) {

            const modifiedFetcherLink = fetcherLink.replace("{pageSize}", paginationModel.pageSize)
                .replace("{page}", paginationModel.page);
            
            setNewLink(modifiedFetcherLink);

        }

    }, [link])

    const { data, isLoading, error } = useSWR(fetcherLink, fetcherFn, { refreshInterval });

    function handleCellClick(params) {
        receiverFn(params?.row);
        return;
    };

    function handleRowSelectionModelChange() {

        const selectedRows = apiRef.current.getSelectedRows();
        receiverRowSelectionFn(selectedRows);
        return;

    }

    return (
        <DataGrid checkboxSelection={checkboxSelection} 
                    apiRef={apiRef}
                    rowSelection={rowSelection}
                    onCellClick={handleCellClick} 
                    onRowSelectionModelChange={rowSelectionHandlerFn || handleRowSelectionModelChange}
                    rows={rows || data || []} 
                    columns={columns} 
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    pagination
                    checkboxSelectionVisibleOnly={false}
                    keepNonExistentRowsSelected={true}
                    loading={isLoading || error}
                    getRowId={(row) => row._id }
        />
    );

};

export default DashboardDataGrid;